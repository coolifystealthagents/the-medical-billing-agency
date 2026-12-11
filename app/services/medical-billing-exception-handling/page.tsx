import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Medical Billing Exception Handling", "description": "The work includes identification and documentation of billing exceptions, resolution strategies for claim discrepancies.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/medical-billing-exception-handling"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/medical-billing-exception-handling.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="medical-billing-exception-handling")!; return <Landing s={s}/>}
