import type { ComponentProps, Component } from 'svelte';
import { writable } from 'svelte/store';
import Notification from './Notification.svelte';
import NotificationStack from './NotificationStack.svelte';

type NotificationItem<T extends Component = Component> = {
	id: symbol;
	component: T;
	props: ComponentProps<T>;
};

function useNotificationStack() {
	const notifications = writable<NotificationItem[]>([]);

	
	function create(component: NotificationItem['component'], props: NotificationItem['props'] = {}) {
		const id = Symbol();
		const item = { id, component, props };
		notifications.update((prev) => [...prev, item]);
		return id;
	}

	function destroy() {
		notifications.set([]);
	}

	return {
		subscribe: notifications.subscribe,
		create,
		destroy
	};
}

export const notificationStack = useNotificationStack();
export const createErrorNotification = (title: string, message?: string) => {
	console.error(message);
	notificationStack.create(NotificationStack, {
		title: message ? title : 'Unexpected error occurred',
		body: message ?? title,
		type: 'error'
	});
};
export const createInfoNotification = (title: string, message?: string) => {
	notificationStack.create(NotificationStack, { title, body: message });
};
