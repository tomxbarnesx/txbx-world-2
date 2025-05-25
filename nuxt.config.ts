import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  css: ["~/assets/css/tailwind.css"],
  app: {
    head: {
      bodyAttrs: {
        class: "dark",
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  modules: [
    "@nuxt/eslint",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/fonts",
    "@nuxtjs/supabase",
    "shadcn-nuxt",
    "nuxt-toast",
  ],
  shadcn: {
    /**
     * Prefix for all the imported component
     */
    prefix: "",
    /**
     * Directory that the component lives in.
     * @default "./components/ui"
     */
    componentDir: "./components/ui",
  },
  supabase: {
    redirectOptions: {
      login: "/admin/login",
      callback: "/confirm",
      include: ["/admin(/*)?"],
      exclude: ["/"],
      saveRedirectToCookie: false,
    },
  },
  experimental: {
    clientNodeCompat: true,
  },
  image: {
    domains: [process.env.CLOUDFRONT_CDN!],
  },
});
