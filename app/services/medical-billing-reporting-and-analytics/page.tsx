import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Medical Billing Reporting and Analytics", "description": "The work includes customized billing performance reports, trend analysis and key metric tracking.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/medical-billing-reporting-and-analytics"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/medical-billing-reporting-and-analytics.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="medical-billing-reporting-and-analytics")!; return <Landing s={s}/>}
