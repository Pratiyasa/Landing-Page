gsap.from("#img1",{
    delay:0.4,
    opacity:0,
    y:-60,
    duration:1
})

gsap.from("#img2",{
    delay:0.4,
    opacity:0,
    x:60,
    duration:1
})

gsap.from("#img3",{
    delay:0.4,
    opacity:0,
    y:60,
    duration:1
})

gsap.from("#page2 h5",{
    opacity:0,
    duration:1,
    y:10,
    scrollTrigger:{
        trigger:"#page2 h5",
        scroll:`#main`,
        start:`top 80%`,
    }
})

gsap.from("#page2 h3",{
    opacity:0,
    duration:1,
    y:10,
    scrollTrigger:{
        trigger:"#page2 h3",
        scroll:`#main`,
        start:`top 60%`,
    }
})
gsap.from("#page2 #about",{
    opacity:0,
    duration:1,
    y:10,
    scrollTrigger:{
        trigger:"#page2 #about",
        scroll:`#main`,
        start:`top 80%`,
    }
})