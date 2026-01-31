import rateLimit from 'express-rate-limiy'
const limiter=rateLimit({
    windowMS:60 * 1000,
    max:3
})

export default limiter