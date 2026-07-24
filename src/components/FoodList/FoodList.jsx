import FoodItem from "../FoodItem/FoodItem"
import { List } from "./FoodList-style"
function FoodList() {
    return (
        <List>
            <FoodItem 
            img={'https://images.unsplash.com/photo-1568901346375-23c9450c58cd'}
            title={'Smoked salmon burger'}
            min={'20'}
            servigs={'6'}
            calories={'210'}
            number={0}
            />
            <FoodItem 
            img={'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'}
            title={'Tomatoes With Creamy Feta'}
            min={'15'}
            servigs={'3'}
            calories={'600'}
            number={0}
            />
            <FoodItem 
            img={'https://images.unsplash.com/photo-1512621776951-a57141f2eefd'}
            title={'Spicy potato salad'}
            min={'30'}
            servigs={'2'}
            calories={'320'}
            number={1}
            />
            <FoodItem 
            img={'https://images.unsplash.com/photo-1633945274405-b6c8069047b0'}
            title={'Chicken Biryani'}
            min={'40'}
            servigs={'4'}
            calories={'700'}
            number={3}
            />
        </List>
    )
}

export default FoodList