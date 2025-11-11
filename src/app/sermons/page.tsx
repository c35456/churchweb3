import { getSiteSettings } from "@/lib/site";
import { redirect } from "next/navigation";

export default async function SermonsPage() {
    const settings = await getSiteSettings();
    const sermonsUrl = settings?.sermonsUrl || 'https://gcchurchpa.churchcenter.com/channels/5927';
    
    // Redirect to Church Center for sermons
    redirect(sermonsUrl);
}
