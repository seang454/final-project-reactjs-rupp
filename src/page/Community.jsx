import Categories from "../components/community/Categories";
import Discussions from "../components/community/Discussion";
import Footer from "../components/community/Footer";
import Header from "../components/community/Header";
import Hero from "../components/community/Hero";
import TrendingProjects from "../components/community/Treding-projects";
import UserProfiles from "../components/community/User-profile";


export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background to-muted">
        <Header/>
        <Hero/>
        <Categories/>
        <TrendingProjects/>
        <UserProfiles/>
        <Discussions/>
        <Footer/>
    </main>
  )
}
