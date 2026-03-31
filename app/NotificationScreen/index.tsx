import EmptyNotificationIcon from "@/components/assets/icons/notification-empty.svg";
import WidgetNavigationBar from "@/components/screens/home/components/widgetbar";
import Header from "@/components/screens/home/sections/header";
import { Text } from "@/components/ui/text";
import { useAppDispatch, useAppSelector } from "@/store";
import { fetchNotificationCount } from "@/store/slices/home";
import axiosInstance from "@/utils/axiosInstance";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

dayjs.extend(relativeTime);

type NotificationItem = {
  id: string;
  title: string;
  body: string;
  created_at: string;
  message_status: "read" | "unread";
};

const LIMIT = 10;

const NotificationScreen = () => {
  const { notificationCount } = useAppSelector((state) => state.home);
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [toggleReadLoading, setToggleReadLoading] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchData = async (pageNum = 1, append = false) => {
    if (loading || loadingMore) return;

    if (pageNum === 1) setLoading(true);
    else setLoadingMore(true);

    try {
      const resp = await axiosInstance.get(
        `/notification?page=${pageNum}&limit=${LIMIT}`
      );
      const items = resp?.data?.data?.items ?? [];

      if (append) {
        setNotifications((prev) => {
          const existingIds = new Set(prev.map((n) => n.id));
          const filteredNew = items.filter((n) => !existingIds.has(n.id));
          const newData = [...prev, ...filteredNew];
          if (newData.length >= notificationCount) setHasMore(false);
          return newData;
        });
      } else {
        setNotifications(items);
        if (items.length >= notificationCount) setHasMore(false);
      }
    } catch (error: any) {
      console.log("🚨 Error fetching notifications:", error.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchData(1, false);
  }, []);

  const handleLoadMore = () => {
    if (!hasMore || loadingMore || notifications.length >= notificationCount)
      return;

    const nextPage = page + 1;
    setPage(nextPage);
    fetchData(nextPage, true);
  };
  const handleNotificationClick = async (id: string) => {
    try {
      setToggleReadLoading(true);
      await axiosInstance.get(`/notification/${id}`);
      dispatch(fetchNotificationCount());
      setNotifications((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, message_status: "read" } : item
        )
      );
      // fetchData(page, false); // Refresh first page
      setToggleReadLoading(false);
    } catch (error) {
      console.error("Error accessing notification:", error);
    }
  };

  const renderNotification = ({ item }: { item: NotificationItem }) => {
    const isUnread = item.message_status === "unread";
    const Wrapper = isUnread ? TouchableOpacity : View;

    return (
      <View className="bg-[#161B27] px-4 py-3 rounded-xl mb-4">
        <Wrapper
          {...(isUnread && {
            onPress: () => handleNotificationClick(item.id),
          })}
          style={{ flexDirection: "row", alignItems: "flex-start" }}
        >
          <Text
            className={`${
              isUnread ? "text-green-500" : "text-[#161B27]"
            } mt-1 mr-2`}
          >
            ●
          </Text>

          <View style={{ flex: 1 }}>
            <Text
              className="text-white font-semibold mb-1"
              style={{ fontSize: 16 }}
            >
              {item.title}
            </Text>
            <Text className="text-gray-400 text-sm mb-1">{item.body}</Text>
            <Text className="text-gray-500 text-xs">
              {dayjs(item.created_at).fromNow()}
            </Text>
          </View>
        </Wrapper>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0C0C11" }}>
      <View style={{ backgroundColor: "rgba(27,30,44,1)", width: "100%" }}>
        <Header />
      </View>

      <View className="px-6 mt-4">
        <Text className="text-white text-3xl font-bold mb-6">
          Notifications
        </Text>
      </View>

      {loading && (
        <View className="justify-center items-center mt-10">
          <ActivityIndicator size="large" color="#00ff00" />
        </View>
      )}

      {!loading && notifications.length === 0 && (
        <View className="flex-1 items-center justify-center mt-10">
          <EmptyNotificationIcon />
          <Text className="text-2xl mt-6 text-white">No notifications yet</Text>
          <Text className="mt-2 text-gray-400">
            New notifications will show up here
          </Text>
        </View>
      )}

      {!loading && notifications.length > 0 && (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderNotification}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.3}
          ListFooterComponent={
            loadingMore ? (
              <View style={{ paddingVertical: 20 }}>
                <ActivityIndicator size="small" color="#00ff00" />
              </View>
            ) : null
          }
        />
      )}

      <View
        style={{
          paddingBottom: insets.bottom + 20,
          backgroundColor: "#0C0C11",
        }}
      >
        <WidgetNavigationBar />
      </View>

      {toggleReadLoading && (
        <View
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <ActivityIndicator size="large" color="#00ff00" />
        </View>
      )}
    </View>
  );
};

export default NotificationScreen;
