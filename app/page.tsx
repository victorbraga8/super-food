import MainBanner from "@/components/banner/main";
import CategoryList from "@/components/category-list";
import Header from "@/components/header";
import SearchBar from "@/components/search-bar";

export default function Home() {
  return (
    <div className="">
      <Header />
      {/* <div className="px-40">
        <SearchBar />
        <h1 className="text-3xl font-bold text-center my-10">Welcome to SuperFood</h1>
      </div> */}
      <MainBanner />
      <CategoryList />
    </div>
  );
}
