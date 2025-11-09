

import Header from './components/Header';
import Entry from './components/Entry';
import data  from './data';
import Mangas from './components/Mangas';
import sauce from './sauce'
export default function App() {
//Ma logique
    const entryElements = data.map((entry) => {
        return (
            <Entry
                key={entry.id}
                entry={entry}
            />
        )
    })
// Mangas -> data

const otakuFace = sauce.map((otaku)=>{
    return (
        <Mangas key={otaku.id} otaku={otaku}/>
    )
})
// :::::::::::::::::::::::::::::::::::://

    return (
        <>
            <Header />
            <main className="container">
                {entryElements}
                {otakuFace}
            </main>
        </>
    )
}