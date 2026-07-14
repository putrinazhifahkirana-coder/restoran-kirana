// ================================
// DATA MENU
// ================================

let hargaMenu = 0;

// ================================
// PILIH MENU
// ================================

function pilihMenu(nama, harga){

    document.getElementById("menuDipilih").value = nama;

    hargaMenu = harga;

    hitungTotal();

}

// ================================
// HITUNG TOTAL
// ================================

function hitungTotal(){

    let jumlah = document.getElementById("jumlah").value;

    if(jumlah == "" || jumlah < 1){
        jumlah = 1;
        document.getElementById("jumlah").value = 1;
    }

    let total = hargaMenu * jumlah;

    document.getElementById("total").value =
    "Rp " + total.toLocaleString("id-ID");

}

document.getElementById("jumlah").addEventListener("input", hitungTotal);

// ================================
// PENCARIAN MENU
// ================================

const search = document.getElementById("search");

search.addEventListener("keyup", function(){

    const keyword = search.value.toLowerCase();

    const menu = document.querySelectorAll(".menu-item");

    menu.forEach(function(item){

        const nama = item.innerText.toLowerCase();

        if(nama.indexOf(keyword) > -1){

            item.style.display = "block";

        }else{

            item.style.display = "none";

        }

    });

});

// ================================
// FORM PEMESANAN
// ================================

document.getElementById("formOrder")
.addEventListener("submit", function(e){

    e.preventDefault();

    let nama = document.getElementById("nama").value;

    let menu = document.getElementById("menuDipilih").value;

    let jumlah = document.getElementById("jumlah").value;

    let total = document.getElementById("total").value;

    if(menu == ""){

        alert("Silakan pilih menu terlebih dahulu!");

        return;

    }

    alert(

`Terima kasih ${nama}

Pesanan Anda berhasil.

Menu : ${menu}

Jumlah : ${jumlah}

Total : ${total}

Silakan datang ke restoran kami 😊`

);

    this.reset();

    document.getElementById("menuDipilih").value="";

    document.getElementById("total").value="";

});

// ================================
// NAVBAR SCROLL
// ================================

window.addEventListener("scroll", function(){

    let navbar = document.querySelector(".navbar");

    if(window.scrollY > 80){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");

    }

});

// ================================
// BACK TO TOP
// ================================

let topBtn = document.getElementById("topBtn");

window.onscroll = function(){

    if(document.body.scrollTop > 200 ||
       document.documentElement.scrollTop > 200){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

}

topBtn.onclick = function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

// ================================
// ANIMASI CARD
// ================================

const cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("mouseenter", function(){

        card.style.transform="translateY(-10px)";

    });

    card.addEventListener("mouseleave", function(){

        card.style.transform="translateY(0px)";

    });

});

// ================================
// WELCOME
// ================================

window.onload = function(){

    console.log("Selamat datang di Restoran Nusantara");

}