function Comprar(){
    let Producto = document.getElementById("Merch").value;
    let Envio = document.getElementById("Envio").value;
    let Correo = document.getElementById("Correo").value;

    if(Correo===""){
        alert("Primero escrite tu correo para poder contactarte")
    }else{
        if(Envio=="Si"){//si escogió envio
            if(Producto=="Gorra"){
                alert("Te enviaremos tu gorra de $999 a domicilio, contactaremos a "+Correo+" para entrega.")
            }else{
                if(Producto=="Jersey"){
                alert("Te enviaremos tu Jersey de $1428 a domicilio, contactaremos a "+Correo+" para entrega.")
            }
            else{
                if(Producto=="Pantalón"){
                alert("Te enviaremos tu pantalón de $5294 a domicilio, contactaremos a "+Correo+" para entrega.")
            }else{
                if(Producto=="Termo"){
                alert("Te enviaremos tu termo de $213 a domicilio, contactaremos a "+Correo+" para entrega.")
            }else{
                if(Producto=="Tenis"){
                alert("Te enviaremos tus tenis de $224 a domicilio, contactaremos a "+Correo+" para entrega.")
            }else{
                if(Producto=="Chamarra"){
                alert("Te enviaremos tu chamarra de $5499 a domicilio, contactaremos a "+Correo+" para entrega.")
            }
            }
            }
            }
            }
        }

        //si no escogió envio
    }else{
            if(Producto=="Gorra"){
                alert("Te espera tu compra de Gorra de $999, contactaremos a "+Correo+" para verificar.")
            }else{
                if(Producto=="Jersey"){
                alert("Te espera tu Jersey de $1428, contactaremos a "+Correo+" para verificar.")
            }else{
                if(Producto=="Pantalón"){
                alert("Te espera tu pantalón de $5294, contactaremos a "+Correo+" para verificar.")
        }else{
                if(Producto=="Termo"){
                alert("Te espera tu termo de $213,contactaremos  a "+Correo+" para verificar.")
        }else{
                if(Producto=="Tenis"){
                alert("Te esperan tus tenis de $224, contactaremos a "+Correo+" para verificar.")
            }else{
                if(Producto=="Chamarra"){
                alert("Te espera tu chamarra de $5499, contactaremos a "+Correo+" para verificar.")
            }
            }
        }
        }
        }
        }
    }
}
}