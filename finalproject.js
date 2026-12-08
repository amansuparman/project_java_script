// ambil elemen HTML untuk halaman utama
let areamenu = document.getElementById("areamenu");
let areakeranjang = document.getElementById("areakeranjang");
let totalharga = document.getElementById("totalharga");
// database dummy untuk menu warkop
let daftarmenu = ["kopi","susu","mie rebus","teh manis","mie goreng"];
let hargamenu = [5000,7000,8000,3000,10000];
// placeholder untuk keranjang
let keranjang = [];
function rendermenu(){
    let elemenhtml = "<ul class='list-group'>";
    for (let i=0 ; i < daftarmenu.length ; i++){
        elemenhtml +=`
        <li class='list-group-item d-flex justify-content-between align-items-center'>
        <div>
        <h5 class='mb-0'>${daftarmenu[i]}</h5>
        <small class='text-muted'>RP.${hargamenu[i]}</small>
        </div>
        <button class='btn btn-primary btn-sm' onclick='tambahkeranjang(${i})'>Tambah</button>
        </li>
        `;
    }
    elemenhtml +="</ul>";
    areamenu.innerHTML = elemenhtml;
}
function tambahkeranjang(index){
    keranjang.push(index);
    renderkeranjang();
}
function hapusdarikeranjang(index){
    keranjang.splice(index, 1);
    renderkeranjang();
}
function renderkeranjang(){
    if(keranjang.length === 0){
        areakeranjang.innerHTML=`
        <p class='text-muted text-center'>keranjang masih kosong </p>
        `;
        totalharga.innerHTML = `
        Rp.0
        `
        return;
    }
    let elemenhtml = "<ul class='list-group'>";
    let totalhargapesanan = 0;
    for (let i=0;i < keranjang.length;i++){
        let indexmenu = keranjang[i]; //ambil index dari keranjang
        let namapesanan = daftarmenu[indexmenu];
        let hargapesanan = hargamenu[indexmenu];
        totalhargapesanan = totalhargapesanan + hargapesanan;
        elemenhtml +=`
        <li class='list-group-item d-flex justify-content-between align-items-center list-group-item-success mb-1 rounded'>
        ${namapesanan} (Rp. ${hargapesanan})
        <button onclick='hapusdarikeranjang(${i})' class='btn btn-danger btn-sm'>x</button>
        </li>
        `
    }
    elemenhtml +="</ul>"
    totalharga.innerHTML ="Rp." + totalhargapesanan;
    areakeranjang.innerHTML = elemenhtml
}
renderkeranjang();
rendermenu();
//halaman struk
let halamanutama = document.getElementById("halamanutma");
let halamanstruk = document.getElementById("halamanstruk");
let detailstruk = document.getElementById("detailstruk");
function prosescheckout(){
    if (keranjang.length === 0){
        alert("keranjang masih kosong silahkan pilih menu terlebih dahulu");
        return;
    }
    //halaman struk
    let elemenhtml =`
    <table class='table table-borderless'>
    <tbody>`;

    let totalbelanja = 0;
    for (let i=0;i < keranjang.length ;i++){
        let indexmenu = keranjang[i];
        let nama = daftarmenu[indexmenu];
        let harga = hargamenu[indexmenu];
        totalbelanja += harga;
        elemenhtml +=`
        <tr>
        <td>${nama}</td>
        <td>${harga}</td>
        </tr>`;
    }
    elemenhtml +=`
    </tbody>
     <tfoot class='border-top'>
        <tr>
            <th><strong>TOTAL BAYAR</strong></th>
            <th><strong>Rp. ${totalbelanja}</strong></th>
        </tr>
        </tfoot>
    </table>`;

    detailstruk.innerHTML = elemenhtml;
    halamanutama.classList.add("d-none");
    halamanstruk.classList.remove("d-none");
}
function pesananselesai(){
    keranjang = [];

    renderkeranjang();

    halamanutama.classList.remove("d-none");
    halamanstruk.classList.add("d-none");
}
