import express from "express";
import bodyParser from "body-parser";
import axios from "axios";
import 'dotenv/config';

const app = express();
const port = 3000;
const API_URL = "https://fortnite-api.com/v2/stats/br/v2";

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

const apiKey = process.env.MY_API_KEY;
const config = {
    headers: {
        Authorization: `${apiKey}`,
    }
};

app.get('/', async (req, res) => {
    res.render('index.ejs');
});

app.post('/player_stats', async (req, res) => {
    const userNameEnter = req.body.userName.trim().replace(/\s+/g, ' ');
    if (userNameEnter.length > 0) {
        try {
            const response = await axios.get(`${API_URL}?name=${userNameEnter}`, config);
            const apiData = JSON.stringify(response.data);
            const apiParse = JSON.parse(apiData);
            const apiParseAll = apiParse.data.stats.all;
            const userName2 = apiParse.data.account.name;
            const soloKills = apiParseAll.solo.kills;
            const duoKills = apiParseAll.duo.kills;
            //const trioKills = apiParseAll.trio.kills;
            const squadKills = apiParseAll.squad.kills;
            const totalKills = apiParseAll.overall.kills;
            const totalKD = apiParseAll.overall.kd;
            
            res.render('player_stats.ejs', {
                user: `${userName2}`,
                solo: `${soloKills}`,
                duo: `${duoKills}`,
                squad: `${squadKills}`,
                totalKills: `Total kills: ${totalKills}`,
                totalKD: `Total KD: ${totalKD}`
            });
        } catch (error) {
            res.render('index.ejs', {
                content: 'ERROR',
            });
        }
    } else {
        res.render('index.ejs');
    }
});

app.listen(port, () =>{
    console.log(`Running on port: ${port}`);
});