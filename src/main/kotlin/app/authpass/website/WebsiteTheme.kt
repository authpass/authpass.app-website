package app.authpass.website

import com.dc2f.FillType
import com.dc2f.common.contentdef.*
import com.dc2f.common.theme.*
import com.dc2f.render.*
import com.dc2f.richtext.Pebble
import com.rometools.rome.feed.synd.SyndContentImpl
import com.rometools.rome.feed.synd.SyndEntryImpl
import com.rometools.rome.feed.synd.SyndFeedImpl
import com.rometools.rome.io.SyndFeedOutput
import kotlinx.html.*
import kotlinx.html.dom.document
import org.apache.commons.text.StringEscapeUtils
import org.w3c.dom.Document
import java.time.format.DateTimeFormatter
import java.util.Date
import java.util.Locale

private val dateFormat = DateTimeFormatter.ofPattern("d MMMM yyyy", Locale.ENGLISH)

/** Icons and the logo, included once per page and drawn with [icon]. */
private val icons by lazy {
    requireNotNull(WebsiteTheme::class.java.getResource("/theme/icons.svg")).readText()
}

/**
 * Sets the chosen theme before anything is drawn, so a dark page doesn't flash
 * white. The button that changes it is in web/src/header.ts.
 */
private const val themeScript =
    "try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}"

private class Heading(val id: String, val text: String)

class WebsiteTheme : BaseTheme() {
    override fun configure(config: ThemeConfig) {
        // The first matching renderer wins, so these have to come before the
        // defaults of dc2f-common.
        config.pageRenderer<Blog>(OutputType.rssFeed) { newsFeed() }
        config.pageRenderer<Blog> {
            renderChildren(node.children)
            blog()
        }
        config.pageRenderer<Article> { article() }
        // An HtmlPage is a ContentPage too, but brings its own frame.
        config.pageRenderer<HtmlPage> {
            baseTemplate(appendHtmlDocument(), this, node.seo) { richText(context, node.html) }
        }
        config.pageRenderer<ContentPage> { contentPage() }
        super.configure(config)
    }

    override fun <T> scaffold(
        tc: TagConsumer<T>,
        context: RenderContext<*>,
        seo: PageSeo,
        headInject: HEAD.() -> Unit,
        body: BODY.() -> Unit
    ): Document = document {
        tc.html {
            lang = "en"
            head {
                siteHead(context, seo)
                link(rel = "preload", href = "/fonts/inter-latin-wght-normal.woff2", type = "font/woff2") {
                    attributes["as"] = "font"
                    attributes["crossorigin"] = ""
                }
                link(rel = "apple-touch-icon", href = "/apple-touch-icon.png")
                script { unsafe { raw(themeScript) } }
                headInject()
            }
            body(if (context.node is LandingPage) "home" else null) { body() }
        }
    }

    override fun <T> baseTemplate(
        tc: TagConsumer<T>,
        context: RenderContext<*>,
        seo: PageSeo,
        headInject: HEAD.() -> Unit,
        navbarMenuOverride: (DIV.() -> Unit)?,
        mainContent: DIV.() -> Unit
    ): Document {
        val website = context.rootNode as AuthPassWebsite
        return scaffold(tc, context, seo, {
            headInject()
            link(rel = "alternate", type = "application/rss+xml") {
                href = "/articles/feed-rss.xml"
                attributes["title"] = "AuthPass news and guides"
            }
        }) {
            unsafe { raw(icons) }
            a("#main", classes = "skip") { +"Skip to content" }
            siteHeader(context, website)
            main {
                id = "main"
                tabIndex = "-1"
                div { mainContent() }
            }
            siteFooter(context, website)
        }
    }

    private fun BODY.siteHeader(context: RenderContext<*>, website: AuthPassWebsite) {
        header("top") {
            div("wrap") {
                brand(website)
                nav {
                    attributes["aria-label"] = "Main"
                    val active = website.mainMenu.findActiveEntry(context.renderer.loaderContext, context.node)
                    website.mainMenu.forEachIndexed { index, entry ->
                        // Phones have room for four. The others are in the footer.
                        a(entry.href(context), classes = if (index > 3) "wide" else null) {
                            if (entry == active) {
                                attributes["aria-current"] = if (entry.ref?.referencedContent == context.node) "page" else "true"
                            }
                            span { +entry.linkLabel }
                        }
                    }
                }
                a("/docs/#q", classes = "find") {
                    attributes["aria-label"] = "Search help"
                    icon("i-search", "ic")
                    span("lbl") { +"Search help" }
                    kbd {
                        attributes["aria-hidden"] = "true"
                        +"/"
                    }
                }
                button(type = ButtonType.button, classes = "theme js") {
                    hidden = true
                    attributes["aria-label"] = "Switch between light and dark"
                    icon("i-moon", "ic moon")
                    icon("i-sun", "ic sun")
                }
            }
        }
    }

    private fun BODY.siteFooter(context: RenderContext<*>, website: AuthPassWebsite) {
        footer("foot-s") {
            div("wrap cols") {
                div {
                    brand(website)
                    richText(context, (website.footerContent?.referencedContent as? Partial)?.html)
                }
                website.footerMenu.forEach { menu ->
                    div {
                        h2 { +menu.name }
                        ul {
                            menu.children.forEach { entry -> li { a(entry.href(context)) { +entry.linkLabel } } }
                        }
                    }
                }
            }
        }
    }

    private fun FlowOrPhrasingContent.brand(website: AuthPassWebsite) {
        a("/", classes = "brand") {
            icon("logo")
            +website.name
        }
    }

    /** Pebble pages, such as Download and Help, lay themselves out. Text gets a reading column. */
    private fun RenderContext<ContentPage>.contentPage() {
        baseTemplate(appendHtmlDocument(), this, node.seo) {
            if (node.body is Pebble) {
                richText(context, node.body)
            } else {
                div("wrap read") {
                    article {
                        h1 { +node.seo.title }
                        div("txt") { richText(context, node.body) }
                    }
                }
            }
        }
    }

    private fun RenderContext<Article>.article() {
        val website = rootNode as AuthPassWebsite
        val isNews = href(node).startsWith("/articles/")
        val topic = website.helpTopics.firstOrNull { it.children.any { entry -> entry.ref?.referencedContent == node } }
        val html = (node.html ?: node.body).renderContent(this, null)
        val headings = Regex("""<h2 id="([^"]+)">(.*?)</h2>""", RegexOption.DOT_MATCHES_ALL).findAll(html).map {
            val text = it.groupValues[2].replace(Regex("<[^>]+>"), "").trim()
            Heading(it.groupValues[1], StringEscapeUtils.unescapeHtml4(text))
        }.toList()

        baseTemplate(appendHtmlDocument(), this, node.seo) {
            div(if (topic != null) "wrap art" else "wrap art no-side") {
                if (topic != null) {
                    nav("side") {
                        attributes["aria-label"] = "Guides in this topic"
                        p("hd") { +topic.name }
                        ul {
                            topic.children.forEach { entry ->
                                li {
                                    a(entry.href(context)) {
                                        if (entry.ref?.referencedContent == node) attributes["aria-current"] = "page"
                                        +entry.linkLabel
                                    }
                                }
                            }
                        }
                    }
                }
                article {
                    p("crumb") {
                        if (isNews) {
                            a("/articles/") { +"Blog" }
                        } else {
                            a("/docs/") { +"Help" }
                            if (topic != null) {
                                +" / "
                                a("/docs/#${topic.id}") { +topic.name }
                            }
                        }
                    }
                    h1 { +node.title }
                    if (isNews) {
                        p("byline") {
                            time {
                                dateTime = node.date.toLocalDate().toString()
                                +node.date.format(dateFormat)
                            }
                        }
                    } else {
                        node.subTitle?.let { p("standfirst") { +it } }
                    }
                    div("txt") { unsafe { raw(html) } }
                    section("comments") {
                        h2 { +"Comments" }
                        unsafe { raw(renderDiscourseEmbed(context)) }
                    }
                }
                if (headings.size > 1) {
                    nav("side aside") {
                        attributes["aria-label"] = "On this page"
                        p("hd") { +"On this page" }
                        ul { headings.forEach { li { a("#${it.id}") { +it.text } } } }
                    }
                }
            }
        }
    }

    private fun RenderContext<Blog>.blog() {
        baseTemplate(appendHtmlDocument(), this, node.seo) {
            div("wrap") {
                div("lead") {
                    h1 { +"Blog" }
                    p { +node.seo.description }
                }
                ul("posts") {
                    node.children.sortedByDescending { it.date }.forEach { child ->
                        li {
                            a(href(child), classes = "pic") {
                                tabIndex = "-1"
                                attributes["aria-hidden"] = "true"
                                imageAsPicture(context, child.teaser, "", Resize(480, 320, FillType.Cover)) {
                                    attributes["loading"] = "lazy"
                                }
                            }
                            div {
                                p("byline") {
                                    time {
                                        dateTime = child.date.toLocalDate().toString()
                                        +child.date.format(dateFormat)
                                    }
                                }
                                h2("post-title") { a(href(child)) { +child.title } }
                                div("txt") { markdownSummary(context, child.body) }
                            }
                        }
                    }
                }
            }
        }
    }

    /** Newest first and with summaries, unlike the default feed. */
    private fun RenderContext<Blog>.newsFeed() {
        val feed = SyndFeedImpl()
        feed.feedType = "rss_2.0"
        feed.language = "en"
        feed.title = node.seo.title
        feed.description = node.seo.description
        feed.link = href(node, true)
        feed.entries = node.children.sortedByDescending { it.date }.map { article ->
            SyndEntryImpl().apply {
                title = article.title
                link = href(article, true)
                uri = link
                publishedDate = Date.from(article.date.toInstant())
                description = SyndContentImpl().apply {
                    type = "text/plain"
                    value = article.seo.description
                }
            }
        }
        out.appendln(SyndFeedOutput().outputString(feed))
    }
}

private fun FlowOrPhrasingContent.icon(name: String, classes: String? = null) {
    val attribute = classes?.let { " class=\"$it\"" }.orEmpty()
    span("svg") { unsafe { raw("<svg$attribute aria-hidden=\"true\"><use href=\"#$name\"/></svg>") } }
}

private fun renderDiscourseEmbed(renderContext: RenderContext<*>): String {
    val permalink = StringEscapeUtils.escapeJson(renderContext.href(renderContext.node, absoluteUrl = true))
    //language=html
    return """
    <div id='discourse-comments'></div>

    <script type="text/javascript">
      (function() {
        // A preview must not ask the public forum to start a topic for a draft.
        if (window.location.origin !== 'https://authpass.app') {
          document.getElementById('discourse-comments').closest('section').hidden = true;
          return;
        }
        window.DiscourseEmbed = { discourseUrl: 'https://forum.authpass.app/',
                                  discourseEmbedUrl: '$permalink' };
        var d = document.createElement('script'); d.type = 'text/javascript'; d.async = true;
        d.src = window.DiscourseEmbed.discourseUrl + 'javascripts/embed.js';
        (document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0]).appendChild(d);
      })();
    </script>
    """.trimIndent()
}
