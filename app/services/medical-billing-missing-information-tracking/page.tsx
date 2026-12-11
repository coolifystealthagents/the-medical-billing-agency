import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Medical Billing Missing Information Tracking", "description": "The work includes identifying missing or incomplete information in billing claims and communicating with providers to obtain required data.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/medical-billing-missing-information-tracking"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/medical-billing-missing-information-tracking.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="medical-billing-missing-information-tracking")!; return <Landing s={s}/>}
