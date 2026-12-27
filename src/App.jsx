import { QuarterbackCard } from "./components/quarterbackCard"
import { Header } from "./components/Header"
import { Footer } from "./components/Footer"

function App() {

  const quarterbacks = [
    {
      id: 1,
      name: "Ty Detmer",
      img: "/images/ty-detmer.jpeg",
      years: "1999",
      description: "Detmer won the 1990 Heisman Trophy while playing at BYU."
    },
    {
      id: 2,
      name: "Tim Couch",
      img: "/images/tim-couch.jpg",
      years: "1999 to 2003",
      description: "Couch was the first overall pick in the 1999 NFL Draft, the Browns' first selection of their expansion era."
    },
    {
    id: 3,
    name: "Doug Pederson",
    img: "/images/doug-pederson.jpeg",
    years: "2000",
    description: "Pederson later coached the Philadelphia Eagles to their first Super Bowl title."
  },
    {
      id: 4,
      name: "Spergon Wynn",
      img: "/images/spergon-wynn.jpeg",
      years: "2000",
      description: "Wynn was drafted in the sixth round in 2000, 16 picks ahead of Tom Brady."
    },
    {
      id: 5,
      name: "Kelly Holcomb",
      img: "/images/kelly-holcomb.jpeg",
      years: "2002 to 2004",
      description: "Holcomb threw for 429 yards in a playoff game against the Steelers in January 2003."
    },
    {
      id: 6,
      name: "Jeff Garcia",
      img: "/images/jeff-garcia.jpeg",
      years: "2004",
      description: "Garcia starred for the CFL's Calgary Stampeders before reaching the NFL."
    },
    {
      id: 7,
      name: "Luke McCown",
      img: "/images/luke-mccown.jpeg",
      years: "2004",
      description: "Luke is the younger brother of Josh McCown, who also started at quarterback for the Browns."
    },
    {
      id: 8,
      name: "Trent Dilfer",
      img: "/images/trent-dilfer.jpeg",
      years: "2005",
      description: "Dilfer won Super Bowl XXXV as the starting quarterback of the Baltimore Ravens."
    },
    {
      id: 9,
      name: "Charlie Frye",
      img: "/images/charlie-frye.webp",
      years: "2005 to 2007",
      description: "Frye is an Ohio native who played his college football at Akron."
    },
    {
      id: 10,
      name: "Derek Anderson",
      img: "/images/derek-anderson.jpeg",
      years: "2006 to 2009",
      description: "Anderson earned a Pro Bowl selection for his 2007 season with the Browns."
    },
    {
      id: 11,
      name: "Brady Quinn",
      img: "/images/brady-quinn.jpg",
      years: "2008 to 2009",
      description: "Quinn grew up in Dublin, Ohio, as a Browns fan."
    },
    {
      id: 12,
      name: "Ken Dorsey",
      img: "/images/ken-dorsey.jpeg",
      years: "2008",
      description: "Dorsey quarterbacked the Miami Hurricanes to the national championship for the 2001 season."
    },
    {
      id: 13,
      name: "Bruce Gradkowski",
      img: "/images/bruce-gradkowski.jpeg",
      years: "2008",
      description: "Gradkowski is a Pittsburgh native who played college football at Toledo."
    },
    {
      id: 14,
      name: "Jake Delhomme",
      img: "/images/jake-delhomme.jpg",
      years: "2010",
      description: "Delhomme led the Carolina Panthers to Super Bowl XXXVIII."
    },
    {
      id: 15,
      name: "Seneca Wallace",
      img: "/images/seneca-wallace.jpeg",
      years: "2010 to 2011",
      description: "Wallace once lined up at wide receiver for Seattle and made a memorable catch in the playoffs."
    },
    {
      id: 16,
      name: "Colt McCoy",
      img: "/images/colt-mccoy.jpeg",
      years: "2010 to 2011",
      description: "McCoy left Texas with what was then the record for most wins by an FBS quarterback."
    },
    {
      id: 17,
      name: "Brandon Weeden",
      img: "/images/brandon-weeden.jpeg",
      years: "2012 to 2013",
      description: "Weeden was a minor league pitcher before playing quarterback at Oklahoma State."
    },
    {
      id: 18,
      name: "Thaddeus Lewis",
      img: "/images/thad-lewis.jpeg",
      years: "2012",
      description: "Lewis was a four-year starter at Duke."
    },
    {
      id: 19,
      name: "Brian Hoyer",
      img: "/images/brian-hoyer.jpg",
      years: "2013 to 2014",
      description: "Hoyer is a Cleveland native who played at St. Ignatius High School."
    },
    {
      id: 20,
      name: "Jason Campbell",
      img: "/images/jason-campbell.jpeg",
      years: "2013",
      description: "Campbell led Auburn to an undefeated season in 2004."
    },
    {
      id: 21,
      name: "Johnny Manziel",
      img: "/images/johnny-manziel.jpeg",
      years: "2014 to 2015",
      description: "Still blames Cleveland for self-inflected troubles."
    },
    {
      id: 22,
      name: "Connor Shaw",
      img: "/images/connor-shaw.jpeg",
      years: "2014",
      description: "Shaw never lost a home game as South Carolina's starting quarterback."
    },
    {
      id: 23,
      name: "Josh McCown",
      img: "/images/josh-mccown.jpeg",
      years: "2015 to 2016",
      description: "McCown spent part of 2019 coaching high school football in North Carolina before returning to the NFL."
    },
    {
      id: 24,
      name: "Austin Davis",
      img: "/images/austin-davis.jpeg",
      years: "2015",
      description: "Davis began his college career at Southern Miss as a walk-on."
    },
    {
      id: 25,
      name: "Robert Griffin III",
      img: "/images/robert-griffin-iii.jpeg",
      years: "2016",
      description: "Griffin was also an All-American hurdler at Baylor."
    },
    {
      id: 26,
      name: "Cody Kessler",
      img: "/images/cody-kessler.jpeg",
      years: "2016",
      description: "Kessler threw 39 touchdown passes for USC in 2014."
    },
    {
      id: 27,
      name: "DeShone Kizer",
      img: "/images/deshone-kizer.jpeg",
      years: "2017",
      description: "Kizer is a Toledo, Ohio, native who played college football at Notre Dame."
    },
    {
      id: 28,
      name: "Kevin Hogan",
      img: "/images/kevin-hogan.jpeg",
      years: "2017",
      description: "Hogan started three Rose Bowls during his career at Stanford."
    },
    {
      id: 29,
      name: "Tyrod Taylor",
      img: "/images/tyrod-taylor.jpeg",
      years: "2018",
      description: "Taylor left Virginia Tech as the winningest quarterback in school history."
    },
    {
      id: 30,
      name: "Baker Mayfield",
      img: "/images/baker-mayfield.jpeg",
      years: "2018 to 2021",
      description: "Apparently didn't play 'meaningful games' in Cleveland"
    },
    {
      id: 31,
      name: "Case Keenum",
      img: "/images/case-keenum.jpeg",
      years: "2021",
      description: "Keenum threw the famous \"Minneapolis Miracle\" pass for the Vikings."
    },
    {
      id: 32,
      name: "Nick Mullens",
      img: "/images/nick-mullens.jpeg",
      years: "2021",
      description: "Mullens broke some of Brett Favre's passing records at Southern Miss."
    },
    {
      id: 33,
      name: "Jacoby Brissett",
      img: "/images/jacoby-brissett.jpeg",
      years: "2022",
      description: "Brissett began his college career at Florida before transferring to NC State."
    },
    {
      id: 34,
      name: "Deshaun Watson",
      img: "/images/deshaun-watson.jpeg",
      years: "2022 to 2026",
      description: "Played only 29 games in five years with one of the worst contracts in NFL history."
    },
    {
      id: 35,
      name: "Dorian Thompson-Robinson",
      img: "/images/dtr.jpeg",
      years: "2023 to 2024",
      description: "Thompson-Robinson spent five seasons as UCLA's quarterback."
    },
    {
      id: 36,
      name: "P.J. Walker",
      img: "/images/pj-walker.jpeg",
      years: "2023",
      description: "Walker was a standout for the XFL's Houston Roughnecks in 2020."
    },
    {
      id: 37,
      name: "Joe Flacco",
      img: "/images/joe-flacco.jpeg",
      years: "2023, 2025",
      description: "Flacco was named Most Valuable Player of Super Bowl XLVII."
    },
    {
      id: 38,
      name: "Jeff Driskel",
      img: "/images/jeff-driskel.jpeg",
      years: "2023",
      description: "Driskel was drafted by the Boston Red Sox despite not playing college baseball."
    },
    {
      id: 39,
      name: "Jameis Winston",
      img: "/images/jameis-winston.jpeg",
      years: "2024",
      description: "Winston won the 2013 Heisman Trophy as a redshirt freshman at Florida State."
    },
    {
      id: 40,
      name: "Bailey Zappe",
      img: "/images/bailey-zappe.jpeg",
      years: "2024",
      description: "Zappe set FBS single-season records for passing yards and touchdown passes at Western Kentucky."
    },
    {
      id: 41,
      name: "Dillon Gabriel",
      img: "/images/dillon-gabriel.jpeg",
      years: "2025 to Present",
      description: "Gabriel played college football at UCF, Oklahoma, and Oregon."
    },
    {
      id: 42,
      name: "Shedeur Sanders",
      img: "/images/shedeur-sanders.webp",
      years: "2025 to Present",
      description: "Sanders is the son of Pro Football Hall of Famer Deion Sanders."
    }
  ]

  return (
    <>
      <Header />
      <main>
        {quarterbacks.map(qb => (
          <QuarterbackCard 
            name={qb.name} 
            image={qb.img}
            years={qb.years}
            description={qb.description}
          />
        ))}
      </main>
      <Footer />
    </>
  )
}

export default App
