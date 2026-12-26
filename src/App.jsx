import { QuarterbackCard } from "./components/quarterbackCard"

function App() {

  const quarterbacks = [
    {
      id: 1,
      name: 'Ty Detmer',
      img: '',
      years: '1999-2000',
      description: 'He was subbed out at halftime of his first game'
    },
    {
      id: 2,
      name: 'Tim Couch',
      img: '',
      years: '1999-2003',
      description: 'Until 2020 he was the only QB to play the entire season for the Browns'
    }
  ]

  return (
    <>
      <h1>Browns QB Tracker site under construction</h1>
      {quarterbacks.map(qb => (
        <QuarterbackCard 
          name={qb.name} 
          years={qb.years}
          description={qb.description}
        />
      ))}
    </>
  )
}

export default App
