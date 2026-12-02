import styled from "styled-components"
import { BlogCard } from "../../components/static/BlogCard";
import blog2 from "../../assets/blog2.jpg"
import logo1 from "../../assets/blog1.jpg"
import blog3 from "../../assets/blog3.jpg"


export const Blog = () =>{
    return(
        <BlogContainer id="blog">
           
<BlogCard
image={logo1}
tag1="Digital Education"
tag2="EdTech"
pworld="Your Knowledge Can Outlive the Classroom"
detail="What happens to your knowledge after the lecture ends? A classroom may have four walls, but knowledge has no boundaries. The lessons you teach, the books you write, and the ideas you share can continue reaching people long after you..."
/> 

<BlogCard
image={blog2}
tag1="Digital Education"
tag2="Education in African"
pworld="Africa's Next Educational Breakthrough Will Be Digital"
detail="Imagine a student carrying an entire library in their phone while their backpack is busy carrying snacks. That may sound funny, but it is quickly becoming part of the future of education in Africa. Digital technology is changing how students..."
/>  
<BlogCard
image={blog3}
tag1="Digital Education"
tag2="Education in African"
pworld="Why Every Lecturer Needs a Digital Identity"
detail="Imagine writing a book, publishing research, teaching for 20 years… and Google still looks at you like, “Who is this?” 😂 Today, academic work shouldn’t live only in lecture halls, staff rooms, libraries, or dusty shelves. The way people discover..."
/>         
        </BlogContainer>
    )
}

const BlogContainer = styled.div`
display:flex;
justify-content:center;
align-items:center;
width:100%;
gap:20px;
height:110vh;
align-items:center;
background-color:green;
`;
