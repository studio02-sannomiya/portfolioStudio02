export default function SectionCardBox({children}){
    return(
        <div className="sectionCardBox" style={{
            maxWidth:800,
            padding:"1rem",
            marginInline:"auto",
            display:"flex",
            justifyContent:"center",
            gap:"1rem"
            }}>
        {children}
        </div>
    )
}