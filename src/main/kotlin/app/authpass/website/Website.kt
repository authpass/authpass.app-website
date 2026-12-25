package app.authpass.website

import com.dc2f.ContentDef
import com.dc2f.common.Generator
import com.dc2f.common.contentdef.BaseWebsite
import com.dc2f.common.contentdef.MenuEntry
import com.dc2f.render.RenderContext
import com.dc2f.util.Dc2fConfig

@Suppress("unused")
interface StoreUrls : ContentDef {
    val ios: String
    val android: String
    val macos: String
}

/** A release as listed on the download page. */
interface ReleaseInfo : ContentDef {
    val version: String
    /** Release date, or a short remark about the age of this version. */
    val note: String
}

/** One group in Help. Guides show the other entries of their group beside the text. */
interface HelpTopic : ContentDef {
    /** Anchor on the help page. */
    val id: String
    val name: String
    val children: List<MenuEntry>
}

@Suppress("unused")
abstract class AuthPassWebsite : BaseWebsite {
    abstract val storeUrls: StoreUrls
    abstract val helpTopics: List<HelpTopic>

    /** The only place for version numbers. The download page reads them from here. */
    abstract val releases: Map<String, ReleaseInfo>
    /** When somebody last compared [releases] with the stores. */
    abstract val releasesChecked: String

    override fun createLinkedData(context: RenderContext<*>): Map<String, Any?>? = mapOf(
        "@context" to "https://schema.org",
        "@type" to "SoftwareApplication",
        "name" to name,
        "url" to context.href(index, true),
        "image" to config.logo?.href(context, absoluteUri = true),
        "description" to index.seo.description,
        "applicationCategory" to "SecurityApplication",
        "operatingSystem" to "Android, iOS, macOS, Windows, Linux",
        "license" to "https://www.gnu.org/licenses/gpl-3.0.html",
        "offers" to mapOf("@type" to "Offer", "price" to "0", "priceCurrency" to "EUR")
    )
}

fun main(argv: Array<String>) {
    Generator(
        Dc2fConfig(
            contentDirectory = "web/content",
            staticDirectory = "web/static",
            rootContentType = AuthPassWebsite::class,
            theme = WebsiteTheme(),
            urlConfigFromRootContent = { it.config.url },
            assetBaseDirectory = "src/main/resources"
        )
    ).main(argv)
//    Generator.generate(
//        Generator.Dc2fConfig(
//            contentDirectory = "web/content",
//            staticDirectory = "web/static",
//            setupClass = WebsiteSetup::class
//        )
//    )
}
