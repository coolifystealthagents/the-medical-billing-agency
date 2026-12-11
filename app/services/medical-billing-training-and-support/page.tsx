import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Medical Billing Training and Support", "description": "The work includes conducting comprehensive training sessions for medical billing staff and offer ongoing support and troubleshooting for billing processes.", "alternates": {"canonical": "https://themedicalbillingagency.com/services/medical-billing-training-and-support"}, "openGraph": {"images": ["https://themedicalbillingagency.com/service-photos/medical-billing-training-and-support.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="medical-billing-training-and-support")!; return <Landing s={s}/>}
