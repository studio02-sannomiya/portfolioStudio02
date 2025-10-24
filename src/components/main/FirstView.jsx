import firstViewImg from "./../../assets/images/cat01.jpg"

export default function FirstView(){
    return(
        <>
            <div className="firstView">
                <img src={firstViewImg} alt="ねこ画像" />
            </div>
        </>
    )
}