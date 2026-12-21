rootProject.name = "authpass.app-site"

// Use the published release unless explicitly developing dc2f alongside the site.
if (providers.gradleProperty("useLocalDc2f").orNull == "true") {
    includeBuild("../dc2f.kt")
    includeBuild("../dc2f-common")
    includeBuild("../dc2f-edit-api")
}

