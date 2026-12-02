import type { Metadata } from "next";
import "./globals.css";
import Footer from "./Footer";
export const metadata: Metadata={title:"HARTENE",icons:{icon:"/brand/hartene-mineral.svg"},description:"THE ART OF ALLOWING｜允許一切流過自己。氣味、藝術與生活選物。",other:{"codex-preview":"development"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-Hant"><body>{children}<Footer/></body></html>}
