// Quarterback card component 

export function QuarterbackCard({name, image, years, description}) {
    return (
        <div className="quarterback-card">
                <div className="image-flexbox">
                    <img src={image} />
                </div>
                <h2>{name}</h2>
                <p>{years}</p>
                <p>{description}</p>        
        </div>
    )
}