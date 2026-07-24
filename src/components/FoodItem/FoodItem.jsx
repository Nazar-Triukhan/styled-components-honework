import { LuAlarmClock } from "react-icons/lu";
import { MdOutlineMiscellaneousServices } from "react-icons/md";
import { CiAlignTop } from "react-icons/ci";
import Difficulty from "../Difficulty/Difficulty";
import { Item , Img, Title, List, Text} from "./FoodItem.style";
function FoodItem ({img, title, min, servigs, calories, number}) {
    return (
          <Item>
              <Img src={img} alt={title} />
              <Title>{title}</Title>
              <List>
                <li><Text><LuAlarmClock />{min} min</Text></li>
                <li><Text><MdOutlineMiscellaneousServices />{servigs} servigs</Text></li>
                <li><Text><CiAlignTop />{calories} calories</Text></li>
              </List>

              <Difficulty number={number}/>
            </Item>
    )
}

export default FoodItem