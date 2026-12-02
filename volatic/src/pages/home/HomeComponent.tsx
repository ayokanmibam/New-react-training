import { Blog } from "./Blog"
import { HomeCard } from "./HomeCard"
import { HomeHero } from "./HomeHero"
import { Homepage } from "./Homepage"


export const HomeComponent = () =>{
    return(
        <div>
            <Homepage />
            <HomeHero />
            <HomeCard />
            <Blog />
        </div>
    )
}