// export default function ListItem({listName , listClass = "baseListItem"}){
//     return(
//         <>
//             <li className={listClass}>{listName}</li>
//         </>
//     )
// }

export default function ListItem({listName = "メニュー" , listClass = "baseClass" , style}){
    return(
        <>
            <li className={listClass} style={style}>{listName}</li>
        </>
    )
}
