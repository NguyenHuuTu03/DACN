import React, { Component } from "react";
import { Link } from "react-router-dom";
import "./footer.css";
class Footer_v1 extends Component {
  componentDidMount() {
    let publicUrl = process.env.PUBLIC_URL + "/";
    const minscript = document.createElement("script");
    minscript.async = true;
    minscript.src = publicUrl + "assets/js/main.js";

    document.body.appendChild(minscript);
  }

  render() {
    let publicUrl = process.env.PUBLIC_URL + "/";
    let imgattr = "Footer logo";

    return (
      <footer className="footer-area pd-top-50 pd-bottom-50">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <h4>Liên hệ</h4>
              <p>Nguyên Xá, Minh Khai, Bắc Từ Liêm, Hà Nội</p>
              <p>Email: LaptopVN@gmail.com</p>
              <p>Hotline: 19001064</p>
            </div>

            {/* Liên kết nhanh */}
            <div className="col-md-4">
              <h4>Liên kết</h4>
              <ul>
                <li>
                  <Link to="/">Trang chủ</Link>
                </li>
                <li>
                  <Link to="/laptop">Sản phẩm</Link>
                </li>
                <li>
                  <Link to="/blog">Tin tức</Link>
                </li>
                <li>
                  <Link to="/contact">Liên hệ</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    );
  }
}

export default Footer_v1;
