$(document).ready(function () {
  let itemId = 0;

  $("#addBtn").click(function () {
    addItem();
  });
  $("#itemInput").keypress(function (e) {
    if (e.which === 13) {
      // Enter key
      addItem();
    }
  });

  function addItem() {
    const itemText = $("#itemInput").val().trim();

    if (itemText === "") {
      $("#itemInput").fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
      return;
    }

    $(".empty-state").remove();
    itemId++;

    const capitalizedText =
      itemText.charAt(0).toUpperCase() + itemText.slice(1);
    const itemHtml = `
                    <li class="list-item" data-id="${itemId}" style="display:none;">
                        <div class="item-content">
                            <span class="item-text">${capitalizedText}</span>
                        </div>
                        <button class="delete-btn">Hapus</button>
                    </li>
                `;

    $("#shoppingList").append(itemHtml);
    $(`[data-id="${itemId}"]`).slideDown(400);
    $("#itemInput").val("");
    updateCounter();
  }

  $("#shoppingList").on("click", ".item-content", function () {
    const listItem = $(this).closest(".list-item");

    if (listItem.hasClass("bought")) {
      listItem.fadeOut(200, function () {
        listItem.removeClass("bought").fadeIn(200);
        updateCounter();
        applyFilter();
      });
    } else {
      listItem.fadeOut(200, function () {
        listItem.addClass("bought").fadeIn(200);
        updateCounter();
        applyFilter();
      });
    }
  });

  $("#shoppingList").on("click", ".delete-btn", function () {
    const listItem = $(this).closest(".list-item");
    const itemText = listItem.find(".item-text").text();

    if (confirm(`Apakah Anda yakin ingin menghapus: "${itemText}"?`)) {
      listItem.slideUp(300, function () {
        $(this).fadeOut(200, function () {
          $(this).remove();
          updateCounter();
          checkEmptyState();
          applyFilter();

          alert("Barang berhasil dihapus!");
        });
      });
    }
  });

  $(".filter-btn").click(function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    const filter = $(this).data("filter");
    applyFilter(filter);
  });

  function applyFilter(filter) {
    if (!filter) {
      filter = $(".filter-btn.active").data("filter");
    }

    const allItems = $(".list-item");

    if (filter === "all") {
      allItems.fadeIn(300);
    } else if (filter === "active") {
      allItems.each(function () {
        if ($(this).hasClass("bought")) {
          $(this).fadeOut(300);
        } else {
          $(this).fadeIn(300);
        }
      });
    } else if (filter === "bought") {
      allItems.each(function () {
        if ($(this).hasClass("bought")) {
          $(this).fadeIn(300);
        } else {
          $(this).fadeOut(300);
        }
      });
    }
  }

  function updateCounter() {
    const totalCount = $(".list-item").length;
    const activeCount = $(".list-item").not(".bought").length;
    const boughtCount = $(".list-item.bought").length;

    $("#totalCount").text(totalCount);
    $("#activeCount").text(activeCount);
    $("#boughtCount").text(boughtCount);
  }

  function checkEmptyState() {
    if ($(".list-item").length === 0) {
      $("#shoppingList").html(
        '<li class="empty-state">Belum ada barang. Tambahkan barang pertama Anda!</li>'
      );
    }
  }
  $("h1").hide().fadeIn(1000);
});
