// Quarterback card component 

export function QuarterbackCard({name, image, years, description}) {
    return (
        <>
            <h2>{name}</h2>
            <p>{years}</p>
            <p>{description}</p>
        </>
    )
}