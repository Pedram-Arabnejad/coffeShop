import React, { Fragment } from "react";

function App() {
    return (
        <Fragment>
            <section className="banner-area" id="home">
                <div className="container">
                    <div className="row fullscreen d-flex align-items-center justify-content-start">
                        <div className="banner-content col-lg-12">
                            <h1 className="text-right">
                                روز خود را با یک قهوه <br />
                                خوشمزه شروع کنید
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            <section className="video-sec-area pb-100 pt-40" id="about">
                <div className="container">
                    <div className="row justify-content-start align-items-center text-right">
                        <div className="col-lg-6 video-right justify-content-center align-items-center d-flex">
                            <div className="overlay overlay-bg"></div>
                            <a className="play-btn" href="#">
                                <img
                                    className="img-fluid"
                                    src="img/play-icon.png"
                                    alt=""
                                />
                            </a>
                        </div>
                        <div className="col-lg-6 video-left">
                            <h1>
                                کافه آرامش
                            </h1>
                            <p>
                                <span>
                                    کافی شاپ ما فضایی دوستانه و آرام برای ملاقات با دوستان یا صرف یک لحظه تنهایی است.
                                    بیایید و در محیطی دلنشین، از نوشیدنی‌ها و خوراکی‌های خوشمزه ما لذت ببرید
                                </span>
                            </p>
                            <img
                                className="img-fluid"
                                src="img/signature.png"
                                alt=""
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="menu-area section-gap" id="coffee">
                <div className="container">
                    <div className="row d-flex justify-content-center">
                        <div className="menu-content pb-60 col-lg-10">
                            <div className="title text-center">
                                <h1 className="mb-10">
                                    چه قهوه ای میل دارین براتون سرو کنیم
                                </h1>
                                <p>
                                    قهوه حاوی آنتی‌اکسیدان‌هاست و می‌تواند انرژی را افزایش دهد،
                                    تمرکز را بهبود بخشد و خطر ابتلا به برخی بیماری‌ها مانند دیابت نوع ۲ و بیماری‌های قلبی را کاهش دهد.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4> قهوه اسپرسو</h4>
                                    <p className="price float-right">
                                        30 تومان
                                    </p>
                                </div>
                                <p>
                                    قهوه غلیظ و پرطعم، تهیه شده از دانه‌های تازه آسیاب‌شده.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4>کاپوچینو</h4>
                                    <p className="price float-right">
                                        70 تومان
                                    </p>
                                </div>
                                <p>
                                    ترکیب قهوه اسپرسو با شیر بخار داده شده و کف شیر.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4>لاته</h4>
                                    <p className="price float-right">
                                        80 تومان
                                    </p>
                                </div>
                                <p>
                                    قهوه اسپرسو با مقدار بیشتری شیر بخار داده شده و کمی کف.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4>موکا</h4>
                                    <p className="price float-right">
                                        80 تومان
                                    </p>
                                </div>
                                <p>
                                    قهوه اسپرسو با شکلات ذوب شده و شیر بخار داده شده، تزیین شده با خامه.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4>شیک شکلات</h4>
                                    <p className="price float-right">
                                        90 تومان
                                    </p>
                                </div>
                                <p>
                                    شکلات داغ و غلیظ با خامه زده شده و تکه‌های شکلات.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4>کیک روز</h4>
                                    <p className="price float-right">
                                        35 تومان
                                    </p>
                                </div>
                                <p>
                                    کیک تازه پخته‌شده که بسته به روز متفاوت است (مثلاً کیک شکلاتی، کیک هویج یا کیک لیمویی).
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4>آیس کافی</h4>
                                    <p className="price float-right">
                                        45 تومان
                                    </p>
                                </div>
                                <p>
                                    قهوه سرد با یخ و شیر، مناسب برای روزهای گرم.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4>اسموتی میوه‌ای</h4>
                                    <p className="price float-right">
                                        70 تومان
                                    </p>
                                </div>
                                <p>
                                    اسموتی تازه تهیه شده از میوه‌های فصلی و ماست.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="single-menu">
                                <div className="title-div justify-content-between d-flex">
                                    <h4>چای</h4>
                                    <p className="price float-right">
                                        35 تومان
                                    </p>
                                </div>
                                <p>
                                    چای داغ با نبات و لیمو تازه و عسل.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="gallery-area section-gap" id="gallery">
                <div className="container">
                    <div className="row d-flex justify-content-center">
                        <div className="menu-content pb-60 col-lg-10">
                            <div className="title text-center">
                                <h1 className="mb-10">
                                    نظرات شما، سرمایه ما!
                                </h1>
                                <p>
                                    ما در کافی شاپ خود به نظرات و پیشنهادات شما اهمیت می‌دهیم. تجربه شما از خدمات و محصولات ما برای ما بسیار ارزشمند است. لطفاً نظرات، انتقادات و پیشنهادات خود را با ما در میان بگذارید تا بتوانیم بهتر از قبل خدمت‌رسانی کنیم. هر نظر شما، گامی به سوی بهبود و ارتقاء کیفیت خدمات ماست. منتظر شنیدن صدای شما هستیم!
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <a href="img/g1.jpg" className="img-pop-home">
                                <img
                                    className="img-fluid"
                                    src="img/g1.jpg"
                                    alt=""
                                />
                            </a>
                            <a href="img/g2.jpg" className="img-pop-home">
                                <img
                                    className="img-fluid"
                                    src="img/g2.jpg"
                                    alt=""
                                />
                            </a>
                        </div>
                        <div className="col-lg-8">
                            <a href="img/g3.jpg" className="img-pop-home">
                                <img
                                    className="img-fluid"
                                    src="img/g3.jpg"
                                    alt=""
                                />
                            </a>
                            <div className="row">
                                <div className="col-lg-6">
                                    <a
                                        href="img/g4.jpg"
                                        className="img-pop-home"
                                    >
                                        <img
                                            className="img-fluid"
                                            src="img/g4.jpg"
                                            alt=""
                                        />
                                    </a>
                                </div>
                                <div className="col-lg-6">
                                    <a
                                        href="img/g5.jpg"
                                        className="img-pop-home"
                                    >
                                        <img
                                            className="img-fluid"
                                            src="img/g5.jpg"
                                            alt=""
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="review-area section-gap" id="review">
                <div className="container">
                    <div className="row d-flex justify-content-center">
                        <div className="menu-content pb-60 col-lg-10">
                            <div className="title text-center">
                                <h1 className="mb-10">
                                    دنیای قهوه و هنر نوشیدنی‌های داغ
                                </h1>
                                <p>در این وبلاگ، به بررسی دنیای جذاب قهوه و نوشیدنی‌های داغ می‌پردازیم. از روش‌های مختلف دم‌آوری قهوه گرفته تا نکات و ترفندهای تهیه نوشیدنی‌های خاص، ما همه چیز را برای شما آماده کرده‌ایم. همچنین، در هر پست سعی داریم داستان‌هایی از سفرهای قهوه‌مان و تجربیات مشتریان عزیز را به اشتراک بگذاریم. با ما همراه باشید و به دنیای دلنشین قهوه قدم بگذارید</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6 col-md-6 single-review">
                            <img src="img/r1.png" alt="" />
                            <div className="title d-flex flex-row">
                                <h4>جوایز و افتخارات</h4>
                                <div className="star">
                                    <i className="fa fa-star checked"></i>
                                    <i className="fa fa-star checked"></i>
                                    <i className="fa fa-star checked"></i>
                                    <i className="fa fa-star"></i>
                                    <i className="fa fa-star"></i>
                                </div>
                            </div>
                            <p>
                                ما مفتخریم که در طول سال‌ها، با تلاش و پشتکار، جوایز متعددی را در زمینه کیفیت و خدمات مشتری دریافت کرده‌ایم. این افتخارات نشان‌دهنده تعهد ما به ارائه بهترین تجربه ممکن به مشتریان عزیز است.
                            </p>
                        </div>
                        <div className="col-lg-6 col-md-6 single-review">
                            <img src="img/r2.png" alt="" />
                            <div className="title d-flex flex-row">
                                <h4>نظرسنجی‌ها و تقدیرنامه‌ها</h4>
                                <div className="star">
                                    <i className="fa fa-star checked"></i>
                                    <i className="fa fa-star checked"></i>
                                    <i className="fa fa-star checked"></i>
                                    <i className="fa fa-star"></i>
                                    <i className="fa fa-star"></i>
                                </div>
                            </div>
                            <p>
                                نظرسنجی‌ها و تقدیرنامه‌های مشتریان ما، گواهی بر کیفیت خدمات و محصولات ماست. ما به نظرات شما اهمیت می‌دهیم و از هر فرصتی برای بهبود استفاده می‌کنیم. این افتخارات نه تنها ما را تشویق می‌کند، بلکه انگیزه‌ای برای ادامه مسیر به سوی تعالی است.
                            </p>
                        </div>
                    </div>
                    <div className="row counter-row">
                        <div className="col-lg-3 col-md-6 single-counter">
                            <h1 className="counter">2536</h1>
                            <p>مشتری ها راضی</p>
                        </div>
                        <div className="col-lg-3 col-md-6 single-counter">
                            <h1 className="counter">7562</h1>
                            <p>کل محصولات</p>
                        </div>
                        <div className="col-lg-3 col-md-6 single-counter">
                            <h1 className="counter">2013</h1>
                            <p>فنجون قهوه</p>
                        </div>
                        <div className="col-lg-3 col-md-6 single-counter">
                            <h1 className="counter">10536</h1>
                            <p>تعداد کل</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="blog-area section-gap" id="blog">
                <div className="container">
                    <div className="row d-flex justify-content-center">
                        <div className="menu-content pb-60 col-lg-10">
                            <div className="title text-center">
                                <h1 className="mb-10">
                                    قهوه، بیش از یک نوشیدنی
                                </h1>
                                <p>
                                    قهوه تنها یک نوشیدنی نیست؛ بلکه نمادی از فرهنگ، ارتباطات و سبک زندگی ماست. هر فنجان قهوه داستانی را روایت می‌کند و فرصتی برای ایجاد ارتباطات عمیق‌تر فراهم می‌آورد. از صبح‌های زود که با عطر دل‌انگیز قهوه آغاز می‌شود تا بعدازظهرهای آرامی که در کافی‌شاپ‌ها با دوستان یا خانواده سپری می‌کنیم، قهوه همواره در کنار ماست.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6 col-md-6 single-blog">
                            <img
                                className="img-fluid"
                                src="img/b1.jpg"
                                alt=""
                            />
                            <ul className="post-tags">
                                <li>
                                    <a href="#">قهوه</a>
                                </li>
                                <li>
                                    <a href="#">سبک زندگی</a>
                                </li>
                            </ul>
                            <a href="#">
                                <h4>قهوه، سبک زندگی</h4>
                            </a>
                            <p>
                                کافی‌شاپ‌ها نه تنها مکان‌هایی برای نوشیدن قهوه هستند، بلکه فضایی برای ملاقات، بحث و تبادل نظر می‌باشند. در این فضاها، مردم به دور هم جمع می‌شوند تا ایده‌ها را به اشتراک بگذارند و لحظاتی را با هم تجربه کنند.
                            </p>
                            <p className="post-date">10 فروردین 1403</p>
                        </div>
                        <div className="col-lg-6 col-md-6 single-blog">
                            <img
                                className="img-fluid"
                                src="img/b2.jpg"
                                alt=""
                            />
                            <ul className="post-tags">
                                <li>
                                    <a href="#">قهوه</a>
                                </li>
                                <li>
                                    <a href="#">راه زندگی</a>
                                </li>
                            </ul>
                            <a href="#">
                                <h4>قهوه، برای زندگی</h4>
                            </a>
                            <p>
                                کافی‌شاپ‌ها نه تنها مکان‌هایی برای نوشیدن قهوه هستند، بلکه فضایی برای ملاقات، بحث و تبادل نظر می‌باشند. در این فضاها، مردم به دور هم جمع می‌شوند تا ایده‌ها را به اشتراک بگذارند و لحظاتی را با هم تجربه کنند.
                            </p>
                            <p className="post-date">10 فروردین 1403</p>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer-area section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5 col-md-6 col-sm-6 footer">
                            <div className="single-footer-widget">
                                <h6>درباره ما</h6>
                                <p>
                                در کافی شاپ آرامش، ما به عشق و هنر قهوه اعتقاد داریم. اینجا، هر فنجان قهوه داستانی دارد و ما مفتخریم که بخشی از داستان شما باشیم. هدف ما ایجاد فضایی گرم و دوستانه است که در آن می‌توانید از لحظات آرامش‌بخش خود لذت ببرید و با دوستان و خانواده‌تان وقت بگذرانید.
                                </p>
                                <p className="footer-text text-center">
                                    Hanie Farjami &copy;
                                    <script>
                                        document.write(new
                                        Date().getFullYear());
                                    </script>
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-5  col-md-6 col-sm-6">
                            <div className="single-footer-widget">
                                <h6>خبرنامه</h6>
                                <p>از آخرین خبرهای ما مطلع باشید</p>
                                <div className="" id="mc_embed_signup">
                                    <form
                                        target="_blank"
                                        novalidate="true"
                                        action="https://spondonit.us12.list-manage.com/subscribe/post?u=1462626880ade1ac87bd9c93a&amp;id=92a4423d01"
                                        method="get"
                                        className="form-inline"
                                    >
                                        <input
                                            className="form-control"
                                            name="EMAIL"
                                            placeholder="ایمیل"
                                            onfocus="this.placeholder = ''"
                                            onblur="this.placeholder = 'ایمیل خود را وارد کنید '"
                                            required=""
                                            type="email"
                                        />
                                        <button className="click-btn btn btn-default">
                                            <i
                                                className="fa fa-long-arrow-right"
                                                aria-hidden="true"
                                            ></i>
                                        </button>
                                        <div
                                            style={{
                                                position: "absolute",
                                                left: "-5000px"
                                            }}
                                        >
                                            <input
                                                name="b_36c4fd991d266f23781ded980_aefe40901a"
                                                tabindex="-1"
                                                value=""
                                                type="text"
                                            />
                                        </div>

                                        <div className="info pt-20"></div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 col-md-6 col-sm-6 social-widget">
                            <div className="single-footer-widget">
                                <h6>ما را دنبال کنید</h6>

                                <div className="footer-social d-flex align-items-center">
                                    <a href="#">
                                        <i className="fa fa-whatsapp"></i>
                                    </a>
                                    <a href="#">
                                        <i className="fa fa-telegram"></i>
                                    </a>
                                    <a href="#">
                                        <i className="fa fa-instagram"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </Fragment>
    );
}

export default App;
