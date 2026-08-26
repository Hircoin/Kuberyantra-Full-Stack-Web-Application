import { Grid } from '@mui/material';
import Categories from '../home/Categories';
import Posts from '../home/post/Posts';



const Community = () => {

    return (
        <>
            <Grid container>
                <Grid item lg={2} xs={12} sm={2}>
                    <Categories /> 
                </Grid>
                <Grid container item xs={12} sm={10} lg={10}>
                    <Posts /> 
                </Grid>
            </Grid>
        </>
    )
}

export default Community;