const BASE_URL = "https://69185d8021a96359486fd01b.mockapi.io/movies";

/* 모달 제어 */
function openModal(id) {
  $(id).css("display", "flex");
}
function closeModal(id) {
  $(id).css("display", "none");
}

$(function () {
  $("#btn_open_add").click(() => openModal("#modal_add"));
  $("#close_add").click(() => closeModal("#modal_add"));

  $("#btn_open_update").click(() => openModal("#modal_update"));
  $("#close_update").click(() => closeModal("#modal_update"));

  $("#btn_detail").click(function () {
    const id = $("#input_id").val();
    if (!id) return alert("id 입력하세요.");

    fetch(`${BASE_URL}/${id}`)
      .then((res) => res.json())
      .then((data) => {
        alert("조회 성공!\n" + JSON.stringify(data));

        $("#edit_title").val(data.title || "");
        $("#edit_director").val(data.director || "");
        $("#edit_year").val(data.year || "");
        $("#edit_rating").val(data.rating || "");
      })
      .catch(() => alert("조회 실패"));
  });

  $("#btn_delete").click(function () {
    const id = $("#input_id").val();
    if (!id) return alert("id 입력하세요.");

    fetch(`${BASE_URL}/${id}`, { method: "DELETE" })
      .then(() => alert("삭제 완료"))
      .catch(() => alert("삭제 실패"));
  });

  $("#btn_add").click(function () {
    let data = {
      title: $("#add_title").val(),
      director: $("#add_director").val(),
      year: Number($("#add_year").val()),
      rating: Number($("#add_rating").val()),
      createdAt: new Date().toISOString(),
    };

    fetch(BASE_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then(() => {
        alert("추가 완료");
        closeModal("#modal_add");
      })
      .catch(() => alert("추가 실패"));
  });

  $("#btn_update").click(function () {
    const id = $("#input_id").val();
    if (!id) return alert("id 입력하세요.");

    let data = {
      title: $("#edit_title").val(),
      director: $("#edit_director").val(),
      year: Number($("#edit_year").val()),
      rating: Number($("#edit_rating").val()),
    };

    fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then(() => {
        alert("수정 완료");
        closeModal("#modal_update");
      })
      .catch(() => alert("수정 실패"));
  });

  $("#btn_list").click(function () {
    fetch(BASE_URL)
      .then((res) => res.json())
      .then((list) => {
        $("#div_list").html("");

        list.forEach((m) => {
          $("#div_list").append(
            `<div>${m.id} : ${m.title} / ${m.director} (${m.year}) [${m.rating}]</div>`
          );
        });
      })
      .catch(() => alert("목록 불러오기 실패"));
  });
});
