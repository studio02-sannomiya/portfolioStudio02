export default function Header({ children }){
    return(
        <header style={{
            maxWidth:"1000",
            padding:16,
            marginInline:"auto",
            backgroundColor:'#b9f1abff',
            textAlign:"center",
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
        }}>
            {children}
        </header>
    )
}