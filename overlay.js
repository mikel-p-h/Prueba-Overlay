window.addEventListener('onWidgetLoad', function (obj) {
    const data = obj.detail.session.data;
    
    if (data["follower-latest"]) {
        document.getElementById('latest-follower-name').innerText = data["follower-latest"].name;
    }
    if (data["subscriber-latest"]) {
        document.getElementById('latest-sub-name').innerText = data["subscriber-latest"].name;
    }
    if (data["tip-latest"]) {
        document.getElementById('top-dono-name').innerText = data["tip-latest"].name;
    }
});

window.addEventListener('onEventReceived', function (obj) {
    if (!obj.detail.event) return;
    
    const listener = obj.detail.listener;
    const data = obj.detail.event;

    if (listener === 'follower-latest') {
        document.getElementById('latest-follower-name').innerText = data.name;
    } else if (listener === 'subscriber-latest') {
        document.getElementById('latest-sub-name').innerText = data.name;
    } else if (listener === 'tip-latest') {
        document.getElementById('top-dono-name').innerText = data.name;
    }
});