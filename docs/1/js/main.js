window.addEventListener('DOMContentLoaded', (event) => {
    console.log('DOMContentLoaded!!');
    const author = 'ytyaru';
    van.add(document.querySelector('main'), 
        van.tags.h1(van.tags.a({href:`https://github.com/${author}/JS.Charset.Ken8.20261230080027/`}, 'Charset.Ken8')),
        van.tags.p('独自1バイト256文字セット。仮名＋英＋数＋約物＋空白。'),
//        van.tags.p('Unique 1-byte 256 character set. Kana + English + Number + Punctuation + Blank.'),
    );
    van.add(document.querySelector('footer'),  new Footer('ytyaru', '../').make());

    const a = new Assertion();
    a.t(true);
    a.f(false);
    a.e(TypeError, `msg`, ()=>{throw new TypeError(`msg`)});
    a.fin();
});
window.addEventListener('beforeunload', (event) => {
    console.log('beforeunload!!');
});

