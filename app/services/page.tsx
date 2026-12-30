import ServiceOverview from "./ServiceOverview";
import type { Metadata } from "next";
import {People} from "../_design/Experience.directory";

export const metadata: Metadata = {"title": "A clearer path through billing work.", "description": "Explore focused services that support your revenue-cycle team. Explore the tasks, records, and handoffs involved, with clinical, coding, and financial decisions kept with qualified staff.", "alternates": {"canonical": "/services"}};

export default function ServicesPage() {
  return <><span hidden data-typography-page="services" /><ServiceOverview extra={<div className="ad-page ad-medical"><People/></div>}/></>;
}
