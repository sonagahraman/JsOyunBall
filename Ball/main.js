  let oyun = document.getElementById('oyun')
        let ball = document.getElementById('ball')
         let bar = document.getElementById('bar')
        let y = 0
        let dy = 5
         let x = 0
        let dx = 5
        let barX  = 0
        setInterval(move,40)
        document.onkeydown = function(e){
            if(e.keyCode ==39 && barX<650) barX +=10
            if(e.keyCode ==37 && barX>0) barX -=10
            ball.style.left =  barX +`px`

        }
        function move(){
             if( x <0 || x>=770) dx*= -1
            if( y <0 || y>=570) dy*= -1
            x += dx
             y += dy
             ball.style.top =  y +`px`
              ball.style.left =  x +`px`
        }
        