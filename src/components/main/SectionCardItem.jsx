import cat02 from './../../assets/images/cat02.jpg'
import cat03 from './../../assets/images/cat03.jpg'
import cat04 from './../../assets/images/cat04.jpg'

const cats = {
  cat02,
  cat03,
  cat04,
};

export default function SectionCardItem({cardHeader = "メニュー" , catId}){
    return(
        <div className="cardItem">
            <h3 style={{
                textAlign:"center"
            }}>{cardHeader}</h3>
            <div className="cardimg" style={{
                maxWidth:300,
                aspectRatio:1,
                borderRadius:"50%",
                overflow:"hidden",
            }}>
            <img src={cats[catId]} alt="ねこ画像" style={{
                width:"100%",
                height:"100%",
                objectFit:"cover",
            }}/>
            </div>
        </div>
    )
}