// API NOTIFICATION MESSAGES
export const API_NOTIFICATION_MESSAGES = {
    loading: {
        title: "Loading...",
        message: "Data is being loaded. Please wait"
    },
    success: {
        title: "Success",
        message: "Data successfully loaded"
    },
    requestFailure: {
        title: "Error!",
        message: "An error occur while parsing request data"
    },
    responseFailure: {
        title: "Error!",
        message: "An error occur while fetching response from server. Please try again"
    },
    networkError: {
        title: "Error!",
        message: "Unable to connect to the server. Please check internet connectivity and try again."
    }
}

// API SERVICE URL
// SAMPLE REQUEST
// NEED SERVICE CALL: { url: "/", method: "POST/GET/PUT/DELETE" }
export const SERVICE_URLS = {
    userLogin: { url: '/login', method: 'POST' },///
    userSignup: { url: '/signup', method: 'POST' },///
    userPaymentdetail: { url: '/paymentdetail', method: 'POST' },
    getAllPosts: { url: '/posts', method: 'GET', params: true },//
    getRefreshToken: { url: '/token', method: 'POST' },
    uploadFile: { url: 'file/upload', method: 'POST' },//
    createPost: { url: 'create', method: 'POST' },//
    squareoffpositionById: { url: '/squareoffposition', method: 'PUT', params: true },//
    clientCall: { url: '/clientcall', method: 'POST' },//
    clientCallforlocal: { url: '/clientcallforlocal', method: 'POST' },//
    getAllPosition: { url: '/position', method: 'GET', params: true },//
    dateReport: { url: '/dateReport', method: 'GET', query: true },
    deletePost: { url: 'delete', method: 'DELETE', query: true },
    getPostById: { url: 'post', method: 'GET', query: true },
    getstockByname: { url: 'stockname', method: 'GET', query: true },
    getstockByweeksignal: { url: 'weeksignal', method: 'GET', query: true },
    getstockBytodayportfolio: { url: 'portfoliochange', method: 'GET', query: true },
    getstockByallportfolio: { url: 'portfoliohistory', method: 'GET', query: true },
    getstockByallworld: { url: 'aiworldportfoliohistory', method: 'GET', query: true },
    getstockByallshortterm: { url: 'aishorttermportfoliohistory', method: 'GET', query: true },
    getstockByalllongterm: { url: 'ailongtermportfoliohistory', method: 'GET', query: true },
    getstockByallrisklover: { url: 'airiskloverportfoliohistory', method: 'GET', query: true },
    getstockByallriskever: { url: 'airiskeverportfoliohistory', method: 'GET', query: true },
    getstockBysignal: { url: 'Signal', method: 'GET', query: true },
    newComment: { url: '/comment/new', method: 'POST' },
    getAllComments: { url: 'comments', method: 'GET', query: true },
    deleteComment: { url: 'comment/delete', method: 'DELETE', query: true },
    updatePost: { url: 'update', method: 'PUT', query: true }
}


