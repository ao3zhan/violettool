(function () {
    'use strict';

    function numberValue(value, fallback) {
        var parsed = parseInt(value, 10);
        return isFinite(parsed) ? Math.max(0, parsed) : fallback;
    }

    function initComplaintButton() {
        var button = document.getElementById('interaction-complaint-button');
        if (!button || button.getAttribute('data-interaction-ready') === '1') {
            return;
        }

        button.style.setProperty('--interaction-complaint-right-desktop', numberValue(button.getAttribute('data-right-desktop'), 24) + 'px');
        button.style.setProperty('--interaction-complaint-bottom-desktop', numberValue(button.getAttribute('data-bottom-desktop'), 96) + 'px');
        button.style.setProperty('--interaction-complaint-right-mobile', numberValue(button.getAttribute('data-right-mobile'), 16) + 'px');
        button.style.setProperty('--interaction-complaint-bottom-mobile', numberValue(button.getAttribute('data-bottom-mobile'), 84) + 'px');
        button.setAttribute('data-interaction-ready', '1');
        button.setAttribute('href', 'complaint.html');
    }

    function showFeedback(form, text, isError, feedbackId) {
        var feedback = document.getElementById(feedbackId || 'complaint-feedback');
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.id = feedbackId || 'complaint-feedback';
            form.parentNode.insertBefore(feedback, form);
        }
        feedback.hidden = false;
        feedback.className = 'form-message ' + (isError ? 'error' : 'success');
        feedback.textContent = text;
        try {
            feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } catch (ignore) {}
        return feedback;
    }

    function initComplaintForm() {
        var form = document.querySelector('form[data-interaction-complaint-form]');
        if (!form || form.getAttribute('data-interaction-ready') === '1') {
            return;
        }

        form.setAttribute('data-interaction-ready', '1');
        form.addEventListener('submit', function (event) {
            event.preventDefault();

            var typeChecked = form.querySelector('input[name="type"]:checked');
            var content = (form.querySelector('[name="content"]') || {}).value || '';
            var contact = (form.querySelector('[name="contact"]') || {}).value || '';
            content = String(content).trim();
            contact = String(contact).trim();

            if (!typeChecked) {
                showFeedback(form, '请选择投诉类型', true);
                return;
            }
            if (!content) {
                showFeedback(form, '请填写问题描述', true);
                return;
            }
            if (!contact) {
                showFeedback(form, '请填写联系方式', true);
                return;
            }

            var submit = form.querySelector('button[type="submit"]');
            if (submit) {
                submit.disabled = true;
                submit.textContent = '提交中...';
            }

            window.setTimeout(function () {
                showFeedback(form, '举报成功', false);
                try {
                    form.reset();
                } catch (ignore) {}

                if (submit) {
                    submit.disabled = false;
                    submit.textContent = '提交';
                }
            }, 280);
        });
    }

    function initContactForm() {
        var form = document.querySelector('form[data-viole-contact-form]');
        if (!form || form.getAttribute('data-interaction-ready') === '1') {
            return;
        }

        form.setAttribute('data-interaction-ready', '1');
        form.addEventListener('submit', function (event) {
            event.preventDefault();

            var name = (form.querySelector('[name="name"]') || {}).value || '';
            var contact = (form.querySelector('[name="contact"]') || {}).value || '';
            var content = (form.querySelector('[name="content"]') || {}).value || '';

            if (!String(name).trim()) {
                showFeedback(form, '请填写您的称呼', true, 'contact-feedback');
                return;
            }
            if (!String(contact).trim()) {
                showFeedback(form, '请填写联系方式', true, 'contact-feedback');
                return;
            }
            if (!String(content).trim()) {
                showFeedback(form, '请填写留言内容', true, 'contact-feedback');
                return;
            }

            var submit = form.querySelector('button[type="submit"]');
            if (submit) {
                submit.disabled = true;
                submit.textContent = '提交中...';
            }

            window.setTimeout(function () {
                showFeedback(form, '提交成功，客服会尽快回复您', false, 'contact-feedback');
                try {
                    form.reset();
                } catch (ignore) {}

                if (submit) {
                    submit.disabled = false;
                    submit.textContent = '提交留言';
                }
            }, 280);
        });
    }

    function init() {
        initComplaintButton();
        initComplaintForm();
        initContactForm();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}());
