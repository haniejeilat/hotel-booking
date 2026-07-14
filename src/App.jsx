import {useState} from 'react';
import './index.css';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faEnvelope,faCopy} from "@fortawesome/free-solid-svg-icons"
const setimages = import.meta.glob('./assets/images/*.{png,svg,webp,jpg,jpeg}',{eager:true});
const images = Object.values(setimages).map((mode) => mode.default);
export default function App() {
const btnlist = [ "Your stay","The house", "Around town","Breakfast","Massages"];
const imglist = [images[2],images[6],images[images.length-7],images[3],images[8]];
const imageslastcontainerlist = [images[images.length-10],images[images.length-3],images[4]];
const textlist = ["ARRIVAL","WIFI","BREAKFAST"];
const text2list =  ["Check-in from 15:00","Le Soleil · Guest","Served 8 - 10:30"];
const text3list = ["Sat, 25 April","Password below","On the terrace"];
const lasttextlist = ["Receipt","Your stay"];
const lasttext1list = ["No MS-2026","0421-AH"];
const lasttext3list = ["Room · La Garrigue x 4 nights","Breakfast x 2 guests","Tourist tax"];
const lasttext4list = ["€ 620.00","€ 96.00","€ 14.40"];
const lasttext5list = ["Check in","25 Apr","Saturday · 15:00"];
const lasttext6list = ["Check out","29 Apr","Wednesday · 11:00"];
const numberslist =  ["01","02","03"];
const orderlistalph = ["A","B","C","D"]
const orderlistalphnum = ["one","two","three","four"]

const ContentShortCut = ({index}) => {
return (
      <>
      <div  id = {`last-container-header-${index}`}>
      <div id = {`last-container-block-${index}`}>
      <img id = {`last-container-img-${index}`} src={imageslastcontainerlist[index]} alt="" />
      <span id ={`last-container-headerspan1-${index}`}>{textlist[index]}</span>
      </div>
      <span id ={`last-container-headerspan2-${index}`}>{numberslist[index]}</span>
      </div>
      <div id = {`last-container-main-${index}`}>
           <span id = {`last-container-mainspan1-${index}`}>{text2list[index]}</span>
           <span id = {`last-container-mainspan2-${index}`}>{text3list[index]}</span>
      </div>
      </>
    );  

};
const BtnShortCut = () => {
   return btnlist.map((keys,index) => {
    return (
        <span key = {index} id = {`card-${index}`}><img id="img-card" src={imglist[index]} alt="" /> {keys}</span>
    );
   })
   };
    
const MainShortCut = ({listdata,insidedata1,insidedata2,orderlist}) => {
   return listdata.map((keys,index) => {
   return (  
   <div key = {index} id = {`main-part1-header-${orderlist[index]}`}>
      <span id = {`main-part1-header-span1-${orderlist[index]}`}>{insidedata1[index]}</span>
       <span id = {`main-part1-header-span2-${orderlist[index]}`}>{insidedata2[index]}</span>
   </div>
   );
   })
}
const [isOpen, setIsOpen] = useState(false);
    return (
    <>
    <div 
  id="container-part1" 
  style={{ height: isOpen ? '100vh' : 'auto' }} 
  className={isOpen ? 'open' : ''}
>
        <div id = 'sunimg-title'>
            <img style={{width:'120px'}} src={images[images.length-1]} alt="" />
            <img 
            id="img-menu" 
            src={images[images.length-8]}
            alt="Menu" 
            onClick={() => setIsOpen(!isOpen)} 
            style={{ cursor: 'pointer' }}
          />
            <hr/>
        </div>
        <div  id= 'five-btn-container'>
        <BtnShortCut/>
        </div>
         <div id = "text-end1">
            <span style= {{color : 'rgb(141,141,141)' ,fontSize:'13px',fontFamily: 'customfont'}}>TODAY IN CASSIS</span>
            <span style= {{color : 'black' ,fontSize:'26px',fontFamily: 'normalitalic'}}>27°</span>
            <span style={{fontFamily: 'customfont',fontSize:'14px'}}>Sunny·light breeze</span>
         </div>
        <div id = "text-end2">
         <div style = {{ display:"flex",lineHeight: "1.6",flexDirection:'column'}}>
            <span style={{fontWeight:'700',color:'#998570',fontFamily: 'customfont',fontSize:'11px'}}>EST. 1987</span> 
            <span style={{fontWeight:'200',color:'#998570',fontFamily: 'customfont',fontSize:'12px'}}>MAISON SOLEIL - 12 RUE DES OLIVIERS - CASSIS</span>
         </div >
         <span style={{fontWeight:'300',color:'#998570',fontFamily: 'customfont',fontSize:'10px'}}>© 2026 MAISON SOLEIL</span>
        </div>
    </div>
    <hr style={{height:'100%'}}/>
    <div id = "container-part2">
        <div id = "header-container">
            <div id = "header-part1">
             <span style = {{width:'200px',fontSize:'11px',letterSpacing: '2px',fontFamily:'customfont1',color:'rgb(101,101,101)'}}>BOOKING · CONFIRMED</span>
             <span  style = {{width:'300px',fontSize:'36px',fontWeight:'500',fontFamily:'normalitalic',color:'black'}}>Bienvenue, <span style={{color:'#C86A36'}}>Lucia.</span></span>
             
            </div>
            <div id = "header-part2">
            <button style={{width:'200px',padding:'7px',width:'150px',border:"1px solid rgb(51,51,51)",borderRadius:'16px', fontFamily: 'customfont1',color:'rgb(51,51,51)',background:'#FAF6F0'}}>Print receipt</button>
            <button style={{width:'200px',padding:'8px',width:'150px',border:"none",borderRadius:'16px',fontFamily: 'customfont1',color:'white',background:'rgb(51,51,51)'}}>Add to calender</button>
            </div>
        </div>
        <div id = "main-container">
         <div id = "main-part1">
         <MainShortCut listdata = {lasttextlist} insidedata1 = {lasttextlist} insidedata2 ={lasttext1list} orderlist={orderlistalph}/>
         <MainShortCut listdata = {lasttext5list} insidedata1 = {lasttext5list} insidedata2 ={lasttext6list} orderlist={orderlistalphnum}/>
         <MainShortCut listdata = {lasttext3list} insidedata1 = {lasttext3list} insidedata2 ={lasttext4list} orderlist={numberslist}/>
         <div id = "main-part1-last1">
      <span id = "main-part1-last1-span1">TOTAL PAID</span>
       <span id = "main-part1-last1-span2">€ 730.40</span>
       </div>
       <div id = "main-part1-last2">
      <span style={{color:"rgb(141,141,141)",fontSize:'10px'}}>PAID · WISE · GBP</span>
       <img style={{width:"60px",height:"25px"}} src={images[1]} alt="" />
       </div>
         </div>
         <img id = "main-container-sun" src={images[images.length-2]} alt="" />
         <div id = "main-part2">
         <div id = "main-part2-last"> 
           <span>Welcome Card</span>
           <img src={images[images.length-5]} alt="" />
         </div>
         <div style = {{display:'flex',flexDirection:'column',padding:"0px 0px 0px 15px"}}>
            <span style = {{color:"#FFDE7A",fontSize:"20px",fontFamily: 'italic'}}>A note from your host,</span>
            <span style= {{fontSize:"30px",color:'white',fontFamily: 'italic'}}>Margaux.</span>
            <span style= {{padding:"10px 15px 0px 5px",wordSpacing:4,fontSize:"14px",lineHeight:1.4,color:'#e3ddd3',fontFamily: 'customfont'}}>We're so glad you're coming. The shutters will be open, the lemonade cold, and the cat, Poivre, pretending not to notice you.</span>
            <span style = {{color:"#FFF4DB",marginTop:"80px",fontSize:"13px",fontFamily: 'customfont'}}>Room</span>
            <span style = {{color:"#FFF4DB",marginTop:"5px",fontSize:"18px",fontFamily: 'customfont'}}>La Garrigue</span>
         </div>
         </div>
        </div>
        <div id = 'last-container'>
         <div id = 'box-1'>
            <ContentShortCut index ={0}/>
            <p>
              Ring the brass bell by the blue door. If we’re at the market, the key is in the terracotta pot by the olive tree.
            </p>
         </div>
         <div id = 'box-2'>
            <ContentShortCut index ={1}/>
            <div id = 'last-btns1'>
            <span id = 'btn1'>Network</span>
            <span id = 'btn2'>Le Soleil · Guest</span>
            </div>
            <div id = 'last-btns2'>
               <span id = 'btn3'>Password</span>
               <div style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'row',gap:'5px'}}>
               <span id = 'btn4'>soleil-2026</span>
               <FontAwesomeIcon icon={faCopy} />
               </div>
</div>
         </div>
         <div id = 'box-3'>
            <ContentShortCut index ={2}/>
            <p>
              Fresh figs, Marseille honey, pain au levain, and espresso. Gluten-free option? Leave a note the night before.
            </p>
         </div>
        </div>
    </div>

    </>
);
};