export default function SectionArtBox({children}){
    return(
        <div className="sectionCardBox" style={{
            maxWidth:800,
            padding:"1rem",
            marginInline:"auto",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            gap:"1rem"
            }}>
                <div>
                    <img src="./cat05.jpg" alt="ねこ画像" />
                </div>

                <div>
                    <h3 style={{textAlign:"center"}}>猫だよ</h3>
                    <p>吾輩は猫である。名前はまだない。吾輩は猫である。名前はまだない。吾輩は猫である。名前はまだない。</p>
                </div>
        {children}
        </div>
    )
}