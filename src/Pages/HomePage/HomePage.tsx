import Header from "../../components/Header";
import Eggs from "../../Tabs/Eggs";
import Locations from "../../Tabs/Locations";
import Monsters from "../../Tabs/Monsters";
function HomePage() {
    return (
        <div>
            <Header />

            <main>
                <h1>Welcome to the Monster Hunter Database</h1>
                <p>Explore the world of Monster Hunter and discover all the monsters, locations, and weapons you can find in the game.</p>
                <Eggs />
                <Locations />
                <Monsters />
            </main>
        </div>
    );
}

export default HomePage;