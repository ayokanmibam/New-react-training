import styled from "styled-components";
// import Cardlogo from "../../assets/blog1.jpg"

interface CardB {
  image: string;
  tag1: string;
  tag2: string;
  pworld: string;
  detail: string;


}


export const BlogCard = ({image, tag1, tag2, pworld, detail}:CardB) =>{
    return(
              <CardBlog>
<CardHeader>
<CardImg src={image} />
</CardHeader>
            <Cardcont>
            <Ptag>{tag1}</Ptag>
            <Ptag2>{tag2}</Ptag2>
            </Cardcont>
            <Pwrd>{pworld}</Pwrd>
            <Details>{detail}</Details>
          <Likes>
            <Likes1><button>like</button></Likes1>
            <Unlike><button>Unlike</button></Unlike>
          </Likes>
        </CardBlog>
        
        
    )
}

const CardBlog = styled.div`
width: 380px;
height:90vh;
display:flex;
flex-direction:column;
gap:5px;
margin-bottom:0px;
flex-direction:column;
background-color:white;
border-radius:15px;
box-shadown:1px 1px 1px 5px;
`;

const CardHeader = styled.div`
width:100%;
height: 220px;
margin:0px;
background-color:white;
border-radius:10px 10px 0px 0px;
`;

const CardImg = styled.img`
width:380px;
height:270px;
border-radius:10px 10px 0px 0px;`
;

const Ptag = styled.p`
margin-top:45px;
width:45%;
color:#593CF7;
border-radius:10px;
text-align:center;
background-color:#93C2E8;
`
const Cardcont = styled.div`
display:flex;
padding:10px;
margin-bottom:0px;
gap:10px;`;

const Ptag2 = styled.p`
width:30%;
margin-top:45px;
background-color:#93C2E8;
color:#593CF7;
border-radius:10px;
text-align:center;
`;
const Pwrd = styled.h3`
color:blue;
margin:0px;
font-size:19px;
padding-left:10px;`
;

const Details = styled.p`
margin-top:0px;
padding-left:10px;
padding-right:10px;
`;


const Likes = styled.div`
display:flex;
margin:10px;
justify-contents:center;
gap:10px;
border:0px;`;

const Likes1 = styled.button`
margin:0px;`;

const Unlike = styled.button`
`;
