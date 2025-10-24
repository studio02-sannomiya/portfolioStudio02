export default function MainSection({sectionClass , sectionHeaderText , children}){
    return(
        <section className={sectionClass}>
            <h2 style={{
                textAlign:"center"
            }}>{sectionHeaderText}</h2>
            {children}
        </section>
    );
}