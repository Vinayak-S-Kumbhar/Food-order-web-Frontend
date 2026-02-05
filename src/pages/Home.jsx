import Hero from "../components/Hero";
import MenuCategories from "../components/MenuCategories";
import TopDishesByCategory from "../components/TopDishesByCategory";

export default function Home() {
    return (
        <>
            <Hero />

            <section style={{ width: "90%", margin: "auto" }}>
                <h2 style={{ marginBottom: "15px" }}>Explore our menu</h2>

                <p>
                    Choose from a diverse menu featuring a delectable array of dishes.
                </p>
                <MenuCategories />
            </section>
            <TopDishesByCategory />
        </>
    );
}
