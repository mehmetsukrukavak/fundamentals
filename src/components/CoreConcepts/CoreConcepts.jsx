import {CoreConceptItem} from "./CoreConceptItem";
import {CORE_CONCEPTS} from "../../data";

export default function  CoreConcepts(){
    return (
        <section id="core-concepts">
            <h2>Time to get started!</h2>
            <ul>
                {CORE_CONCEPTS.map((conceptItem)  =>
                    <CoreConceptItem key={conceptItem.title} {...conceptItem} />)
                }
                {/*<CoreConceptItem {...CORE_CONCEPTS[0]} />*/}
                {/*<CoreConceptItem image={CORE_CONCEPTS[1].image} title={CORE_CONCEPTS[1].title}*/}
                {/*                 description={CORE_CONCEPTS[1].description}/>*/}
                {/*<CoreConceptItem image={CORE_CONCEPTS[2].image} title={CORE_CONCEPTS[2].title}*/}
                {/*                 description={CORE_CONCEPTS[2].description}/>*/}
                {/*<CoreConceptItem image={CORE_CONCEPTS[3].image} title={CORE_CONCEPTS[3].title}*/}
                {/*                 description={CORE_CONCEPTS[3].description}/>*/}
            </ul>
        </section>
    );
}