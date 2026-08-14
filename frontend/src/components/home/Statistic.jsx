export default function Statistic() {
  return (
    <>
      <div className="mb-5 pb-5 px-5">
        <div className="text-center mt-5 pt-5">
          <div className="d-flex align-items-center justify-content-center">
            <div
              className="bg-primary mb-2"
              style={{ width: "150px", height: "2px" }}
            ></div>
            <p className="text-primary mx-2 mb-3 fs-5">Thống Kê</p>
            <div
              className="bg-primary mb-2"
              style={{ width: "150px", height: "2px" }}
            ></div>
          </div>

          <h2 className="fw-bold mb-0">
            Được hàng triệu người trên toàn đất nước tin dùng
          </h2>
          <p className="text-muted">
            Hãy tham gia cộng đồng khách hàng ngày càng lớn mạnh, những người
            tin tưởng ShopMart cho mọi nhu cầu mua sắm của mình.
          </p>
        </div>
        <div className="row gx-4">
          <div className="col-3">
            <div className="bg-light rounded-4 p-5 border">
              <div className="bg-primary-subtle d-flex justify-content-center rounded-4 py-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 640 640"
                  width="50"
                  height="50"
                  fill="blue"
                  className=""
                >
                  <path d="M560.3 301.2C570.7 313 588.6 315.6 602.1 306.7C616.8 296.9 620.8 277 611 262.3L563 190.3C560.2 186.1 556.4 182.6 551.9 180.1L351.4 68.7C332.1 58 308.6 58 289.2 68.7L88.8 180C83.4 183 79.1 187.4 76.2 192.8L27.7 282.7C15.1 306.1 23.9 335.2 47.3 347.8L80.3 365.5L80.3 418.8C80.3 441.8 92.7 463.1 112.7 474.5L288.7 574.2C308.3 585.3 332.2 585.3 351.8 574.2L527.8 474.5C547.9 463.1 560.2 441.9 560.2 418.8L560.2 301.3zM320.3 291.4L170.2 208L320.3 124.6L470.4 208L320.3 291.4zM278.8 341.6L257.5 387.8L91.7 299L117.1 251.8L278.8 341.6z" />
                </svg>
              </div>
              <div className="text-center mt-2">
                <h2 className="fw-bolder mb-0">50K+</h2>
                <p>Tổng sản phẩm</p>
              </div>
            </div>
          </div>

          <div className="col-3">
            <div className=" bg-light rounded-4 p-5 border">
              <div className="bg-success-subtle d-flex justify-content-center rounded-4 py-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="50"
                  height="50"
                  fill="green"
                  className="bi bi-buildings"
                  viewBox="0 0 16 16"
                >
                  <path d="M14.763.075A.5.5 0 0 1 15 .5v15a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V14h-1v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V10a.5.5 0 0 1 .342-.474L6 7.64V4.5a.5.5 0 0 1 .276-.447l8-4a.5.5 0 0 1 .487.022M6 8.694 1 10.36V15h5zM7 15h2v-1.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5V15h2V1.309l-7 3.5z" />
                  <path d="M2 11h1v1H2zm2 0h1v1H4zm-2 2h1v1H2zm2 0h1v1H4zm4-4h1v1H8zm2 0h1v1h-1zm-2 2h1v1H8zm2 0h1v1h-1zm2-2h1v1h-1zm0 2h1v1h-1zM8 7h1v1H8zm2 0h1v1h-1zm2 0h1v1h-1zM8 5h1v1H8zm2 0h1v1h-1zm2 0h1v1h-1zm0-2h1v1h-1z" />
                </svg>
              </div>
              <div className="text-center mt-2 ">
                <h2 className="fw-bolder mb-0">200+</h2>
                <p>Thương hiệu đáng tin cậy</p>
              </div>
            </div>
          </div>

          <div className="col-3">
            <div className=" bg-light rounded-4 p-5 border">
              <div className="bg-danger-subtle d-flex justify-content-center rounded-4 py-3 ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="50"
                  height="50"
                  fill="red"
                  className="bi bi-people"
                  viewBox="0 0 16 16"
                >
                  <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4" />
                </svg>
              </div>
              <div className="text-center mt-2 px-4">
                <h2 className="fw-bolder mb-0">1M+</h2>
                <p>Khách hàng hài lòng</p>
              </div>
            </div>
          </div>

          <div className="col-3">
            <div className=" bg-light rounded-4 p-5 border">
              <div className=" d-flex justify-content-center rounded-4 py-3 bg-warning-subtle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="50"
                  height="50"
                  fill=""
                  className="bi bi-bag-check"
                  viewBox="0 0 16 16"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10.854 8.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7.5 10.793l2.646-2.647a.5.5 0 0 1 .708 0"
                  />
                  <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
                </svg>
              </div>
              <div className="text-center mt-2 ">
                <h2 className="fw-bolder mb-0">500K+</h2>
                <p>Đơn hàng đã hoàn tất</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
