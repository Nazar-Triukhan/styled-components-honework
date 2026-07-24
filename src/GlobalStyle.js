import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  body{
    font-family: "Poppins", sans-serif;
    background:#FFF4D6;
    color: #2B2B2B;
    line-height:1.5;
    padding: 50px;
  }

  ul{
    list-style:none;
  }

  a{
    text-decoration:none;
    color:inherit;
  }

  button{
    border:none;
    outline:none;
    cursor:pointer;
    background:none;
    font:inherit;
  }

  img{
    /* display:block; */
    /* width:100%; */
    /* height:auto; */
    width: 200px;
  }

  h1,h2,h3,h4,h5,h6,p{
    margin:0;
  }

  h1,h2,h3,p, a{
    color: black;
  }


`;