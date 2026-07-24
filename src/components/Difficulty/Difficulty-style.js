import styled from "styled-components";

export const Div = styled.div `

background: ${props => props.$number === 3? '#FF7F50': 'white'}; 
/* #FF7F50 */
padding: 10px 50px 30px 10px;
border-radius: 20px;
margin-top: 20px;
`

export const List = styled.ul `
display: flex;
gap: 10px;
margin-left: 20px;
margin-top: 5px;
`
export const Item = styled.li `
background: wheat;
padding: 5px;
border-radius: 10px;
`

export const Text = styled.p `
color: black;
`

export const Easy = styled.li `
background: red;
padding: 5px;
border-radius: 10px;
`
export const Medium = styled.li `
background: red;
padding: 5px;
border-radius: 10px;
`
export const Hard = styled.li `
background: red;
padding: 5px;
border-radius: 10px;
`