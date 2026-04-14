function shippingCost(){
    let orderTotal = Number(document.getElementById("totalOrder").value);
    let isPrimium = document.getElementById("isPremium").value === "true"

    if(isPrimium || orderTotal > 20){
        document.getElementById("shippingCost").textContent = "the shipping cost is  free"
    }
    else{
        document.getElementById("shippingCost").textContent = "the shipping cost is $2 dollars"
    }
}

