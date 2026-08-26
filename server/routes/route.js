import express from 'express';

import { createPost, updatePost, deletePost, getPost, getAllPosts } from '../controller/post-controller.js';
import { uploadImage, getImage } from '../controller/image-controller.js';
import { newComment, getComments, deleteComment } from '../controller/comment-controller.js';
import { loginUser, singupUser, logoutUser ,paymentDetail} from '../controller/user-controller.js';
import { authenticateToken, createNewToken } from '../controller/jwt-controller.js';
import { getstockNamedata, getstockSignaldata, getstockweekSignaldata,getProxyData} from '../controller/stock-conteroller.js';
import {getstockBytodayportfolio, getstockByallportfolio, getstockByallworld, getstockBysortterm, getstockBylongterm, getstockByrisklover, getstockByriskever} from '../controller/portfolio-controller.js';
import {lastmonthcall, updateSellPrice, createClientCall,createClientCallforlocal, getAllPosition, squareoffPosition, getdateReport} from '../controller/lastmonthcall.js';

import upload from '../utils/upload.js';

const router = express.Router();

router.post('/login', loginUser);
router.post('/signup', singupUser);
router.post('/logout', logoutUser);

router.post('/paymentdetail', paymentDetail);

router.post('/token', createNewToken);



router.put('/lastmonthcall', lastmonthcall);//comon
router.put('/updateSellPrice', updateSellPrice);//comon
router.post('/clientcall', authenticateToken, createClientCall);
router.post('/clientcallforlocal', authenticateToken, createClientCallforlocal);
router.get('/position', authenticateToken, getAllPosition);
router.put('/squareoffposition', authenticateToken, squareoffPosition);
router.get('/dateReport', authenticateToken, getdateReport);


router.post('/create', authenticateToken, createPost);
router.put('/update/:id', authenticateToken, updatePost);
router.delete('/delete/:id', authenticateToken, deletePost);



    

router.get('/post/:id', authenticateToken, getPost);
router.get('/posts', authenticateToken, getAllPosts);

router.get('/stockname/:stockName', authenticateToken, getstockNamedata);
router.get('/Signal/:signal', authenticateToken, getstockSignaldata);
router.get('/weeksignal/:weekSignal', authenticateToken, getstockweekSignaldata);

router.get('/portfoliochange/:portfoliochange', authenticateToken, getstockBytodayportfolio);
router.get('/portfoliohistory/:portfoliochange', authenticateToken, getstockByallportfolio);
router.get('/aiworldportfoliohistory/:portfoliochange', authenticateToken, getstockByallworld);
router.get('/aishorttermportfoliohistory/:portfoliochange', authenticateToken, getstockBysortterm);
router.get('/ailongtermportfoliohistory/:portfoliochange', authenticateToken, getstockBylongterm);
router.get('/airiskloverportfoliohistory/:portfoliochange', authenticateToken, getstockByrisklover);
router.get('/airiskeverportfoliohistory/:portfoliochange', authenticateToken, getstockByriskever);

router.get('/proxy', authenticateToken, getProxyData);
    
router.post('/file/upload', upload.single('file'), uploadImage);
router.get('/file/:filename', getImage);

router.post('/comment/new', authenticateToken, newComment);
router.get('/comments/:id', authenticateToken, getComments);
router.delete('/comment/delete/:id', authenticateToken, deleteComment);

export default router;