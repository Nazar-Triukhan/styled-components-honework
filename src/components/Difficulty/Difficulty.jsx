import { Div, List, Item, Text, Easy, Medium, Hard  } from "./Difficulty-style"
function Difficulty ({number}) {
    console.log(number)
    return (
        <Div $number={number}>
            <h3>Difficulty</h3>
            <List>
                {number === 0?<Easy><Text>Easy</Text></Easy>: <Item><Text>Easy</Text></Item>}
                {number === 1?<Medium><Text>Medium</Text></Medium>: <Item><Text>Medium</Text></Item>}
                {number === 3?<Hard><Text>Hard</Text></Hard>: <Item><Text>Hard</Text></Item>}
 
            </List>
        </Div>
    )
}

export default Difficulty