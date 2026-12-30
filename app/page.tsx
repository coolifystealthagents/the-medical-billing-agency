import type { Metadata } from "next";
import Experience from "./_design/Experience";
export const metadata: Metadata = {"title": "Medical billing administration", "description": "Practical administrative support around claims, payments, and patient accounts. Keep worklists current, missing information visible, and the next action ready for your billing team.", "alternates": {"canonical": "/"}};
export default function Page(){return <><span hidden data-typography-page="home" /><Experience/></>}
