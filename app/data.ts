import { Monitor, Megaphone, MessageCircle, Headset, Users, TrendingUp, Trophy, Landmark, IndianRupee, RefreshCw } from "lucide-react";

export const nav = [["Home","home"],["About Us","about"],["Universities","universities"],["Partner Benefits","benefits"],["Growth Opportunities","growth"],["Contact","contact"]];
export const photos = [
 ["admission-office.jpg","Admission Cell reception"],
 ["building.jpg","Company building"],
 ["office img2.jpg","Counselling space"],
 ["office img1.jpg","Meeting room"],
 ["office img6.jpg","Visitor lounge"],
 ["office img5.jpg","Office interior"]
];
export const universities: [string,Record<string,string>][] = [
 ["Jaipur National University",{
 Regular:"BBA, BCA, B.Tech, B.Com, BA, B.Sc, B.Pharm, Nursing, BPT, Law, Hotel Management and PG courses.",
 Online:"BBA, BCA, B.Com, MBA, MCA, M.Sc Mathematics, MA English, Journalism and diploma programs.",
 Distance:"BA, BBA, BCA, B.Com, B.Sc, MBA, MCA, M.Sc Mathematics and MA English."}],
 ["Mangalayatan University",{
 Regular:"Engineering, Pharmacy, Management, Commerce, Law, Agriculture, Computer Applications, Biotechnology, Physiotherapy and other programs.",
 Online:"BA, BBA, BCA, MA, M.Com and MCA.",
 Distance:"BA, B.Com, B.Sc, Library Science, Journalism, MA, M.Com and MCA."}],
 ["Vivekananda Global University",{
 Regular:"B.Tech, BCA, BBA, B.Com, BPT, Law, BJMC, B.Des, MCA, MBA, Agriculture, Hotel Management and Architecture.",
 "Online / Distance":"BCA, BBA, MCA, MBA and M.Sc Mathematics."}],
 ["Usha Martin University",{Regular:"Management, Computer Applications, Engineering, Diploma, Commerce, Arts, Law, Pharmacy, Allied Health Sciences and Agriculture."}],
 ["Swami Vivekanand Subharti University",{
 Regular:"Polytechnic, BBA, BCA, MBA, MCA, B.Tech, Hotel Management, Agriculture, BPT, Journalism, Fine Arts and Law.",
 Distance:"BA, B.Com, BBA, BCA, B.Sc, MA, M.Com, MBA, M.Sc and MLIS."}],
 ["Mata Tripura Sundari Open University",{Programs:"BA, B.Com, BBA, BCA, MA English, MBA and diploma programs."}]
];
export const others=["Arka Jain University","SRM University, Delhi-NCR, Sonepat","Tula’s Institute, Dehradun","Silver Oak University","IIMT University","Noida International University","Marwadi University","Sandip University","SAGE University, Indore","GNIOT Group of Institutions"];
export const amount="₹5,000–₹10,000";
export const terms="Eligibility and partnership terms apply. The advance is adjusted against the final incentive.";
export const benefits: [typeof Monitor,string,string[]][]=[
 [Monitor,"Admission Cell Online Portal",["Browse universities and courses, generate professional proposals and share them with students.","Download promotional creatives, add student leads, track follow-ups and manage admission opportunities."]],
 [Megaphone,"Free Advertisement Material Support",["Equip your centre with 10 university flex banners and complete counselling files.","Receive university-specific handbills, pamphlets and other promotional resources."]],
 [MessageCircle,"Daily WhatsApp Creatives",["Our digital team sends ready-to-share social media posts through WhatsApp every day.","Each creative features your name and contact number and promotes regular, online or distance programs."]],
 [Headset,"Dedicated Counsellor Support",["Share 2–4 student enquiries daily. Our counsellors work on your behalf and follow up every 2–3 days until admission or a clear response.","Receive updates on each enquiry, revised university proposals and weekly course, fee and exam updates.","You retain your applicable incentive."]],
 [Users,"Student Leads and Enquiry Support",["Receive local and district enquiries through online campaigns, social media, advertising and referrals.","Get direct support with student questions and help converting enquiries into admissions."]],
 [TrendingUp,"Incentive and Growth Support",["Review the applicable incentive for each admission through a transparent earning structure.","A long-term partnership offers room to grow as admission volume increases."]],
 [Trophy,"Recognition and Authorization",["Build credibility with an official memento or trophy and an authorization letter or partner recognition certificate."]],
 [Landmark,"University Admission Portal Access",["Where applicable, use official university portals to manage student admissions, track applications and check status updates."]],
 [IndianRupee,"Advanced Incentive",[amount+" per eligible regular-course admission under the Bihar Student Credit Card or cash mode.",terms]],
 [RefreshCw,"Time-to-Time Updated Promotional Support",["Keep your centre’s materials current with refreshed flex banners, handbills, pamphlets, counselling files and university proposals."]]
];
