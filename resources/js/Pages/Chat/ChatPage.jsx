import { useState, useEffect, useRef } from 'react';
import { router, usePage, Head} from '@inertiajs/react';
import { format as formatDate } from 'date-fns';
import { ru } from 'date-fns/locale';
import Header from '@/Components/HeaderFooter/Header';
import { Link } from '@inertiajs/react';
import '../../../css/chat/style.css';

export default function ChatPage() {
  const { conversations = [], chat = null, messages = [], auth } = usePage().props;
  const [message, setMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = conversations.filter(conv =>
    conv.partner.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const chatMainRef = useRef(null);
  useEffect(() => {
    if (chatMainRef.current) {
      chatMainRef.current.scrollTo({
        top: chatMainRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const formattedDate = chat && chat.created_at ? formatDate(new Date(chat.created_at), 'dd MMMM yyyy', { locale: ru })
    : 'Пока нет';
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim() && !selectedFile) return;

    const formData = new FormData();
    formData.append('body', message);
    if (selectedFile) {
      formData.append('file', selectedFile);
    }

    router.post(`/chats/${chat?.id}/messages`, formData, {
      onSuccess: () => {
        setMessage('');
        setSelectedFile(null);
      },
      onError: (errors) => {
        console.error('Error sending message:', errors);
        alert(Object.values(errors).join('\n'));
      },
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
  };
  const iconMapping = {
    pdf: '/chat/img/pdf.png',
    doc: '/chat/img/doc.png',
    docx: '/chat/img/doc.png',
    jpg: '/chat/img/image.png',
    png: '/chat/img/image.png',
    fig: '/chat/img/figma.png',
  };
  const getFileIcon = () => {
    if (!selectedFile) return null;

    const fileName = selectedFile.name;
    const ext = fileName.split('.').pop().toLowerCase();
    return iconMapping[ext] || '/chat/img/file.png';
  };
  // Обработка поиска
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  // Автоматическая прокрутка к последнему сообщению
  useEffect(() => {
    const chatContainer = document.querySelector('.user__chat__block');
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  }, [messages]);

  // Проверка, является ли файл изображением
  const isImage = (mimeType) => {
    return mimeType && ['image/jpeg', 'image/png'].includes(mimeType);
  };

  return (
    <>
      <Header />
      <Head title="Чат" />

      <section className="chat">
        <div className="container mx-auto px-4">
          <div className="chat__block flex border border-gray-300 rounded-lg shadow-lg h-[720px] overflow-hidden">
            <div className="chat__block__item w-1/3 border-r border-gray-300 flex flex-col">
              <div className="chat__block__item__searchUser p-6 border-b border-gray-300">
                <form>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearch}
                    placeholder="Поиск"
                    className="w-full p-2 text-center text-lg border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </form>
              </div>
              <div className="chat__user__block flex-1 overflow-y-auto bg-white">
                {filteredConversations.map(conv => (
                  <Link
                    key={conv.conversation_id}
                    href={`/chats/${conv.conversation_id}`}
                    className={`chat__user__item flex items-center p-4 gap-6 bg-gray-00 hover:bg-gray-200 transition-colors border-b ${chat?.id === conv.conversation_id ? 'bg-gray-200' : ''}`}
                  >
                    <img
                      src={conv.partner.img || '/img/userimgchat.png'}
                      alt={conv.partner.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="userchat flex flex-col gap-2">
                      <h3 className="text-lg font-medium">{conv.partner.name}</h3>
                      <p className="text-sm text-gray-600 truncate userprchat">
                        {conv.last_message ? (
                          <>
                            <span className="pr-2">{conv.last_message.user_id !== auth.id ? 'Вы:' : 'Он:'}</span>
                            {conv.last_message}
                          </>
                        ) : 'Нет сообщений'}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            {/* Переписка */}
            <div className="chat__block__item flex-1 flex flex-col relative">
              {chat ? (
                <>
                  <div className="chat__block__item__header flex items-center justify-between p-4 border-b border-gray-300 bg-gray-50">
                    <Link
                      href={`/profile/${chat.partner?.id}`}
                      className="imguser">
                      <img
                        src={chat.partner?.img || '/img/userimgchat.png'}
                        alt={chat.partner?.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <p className="text-xl font-medium">{chat.partner?.name}</p>
                    </Link>
                    {chat.order ? (
                      <span className="text-sm text-gray-600">
                        Заказ: {chat.order.service_title}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-600">Общий чат</span>
                    )}
                  </div>
                  <div className="user__chat flex-1 overflow-y-auto " ref={chatMainRef}>
                    <p className="text-center datechats text-sm text-gray-500 mb-4">{formattedDate}</p>
                    <div className="user__chat__block textuser">
                      {messages.map(msg => (
                        <div
                          key={msg.id}
                          className={`user__chat__item  rounded-lg ${msg.user_id === auth.id ? ' ml-auto ' : ''
                            }`}
                        >
                          <div className='headerMessage'>
                            <img
                              src={msg.user.img || '/img/userimgchat.png'}
                              alt={msg.user.name}
                              className="w-8 h-8 rounded-full"
                            />
                          </div>
                          <div className="chat__user__item__block">
                            <h3 className="text-sm font-medium text-gray-800">{msg.user.name}</h3>
                            <div className='flexs '>
                              <div>
                                {msg.file && (
                                  <>
                                    {isImage(msg.file.mime_type) ? (
                                      <a href={msg.file.url} target="_blank">
                                        <img
                                          src={msg.file.url}
                                          alt={msg.file.name}
                                          className="mt-2 max-w-[400px] rounded-lg mb-3"
                                        />
                                      </a>
                                    ) : (
                                      <a
                                        href={msg.file.url}
                                        target="_blank"
                                        className="text-sm text-blue-500 underline mt-2 block"
                                      >
                                        {msg.file.name}
                                      </a>
                                    )}
                                  </>
                                )}
                                <div className="textBlock">
                                  {msg.body && <p className="text-base  messageBodytext">{msg.body}</p>}
                                  <p className="text-sm  font-medium text-gray-700">  {msg.created_at ? new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '00:00'}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="user__chat__btn__block bg-white ">
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                      <label className="cursor-pointer">
                        <img src={'/chat/img/file.png'} className='imgChatIcon' alt="file" />
                        <input
                          type="file"
                          accept=".doc,.docx,.pdf,.jpg,.png,.fig"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>

                      {selectedFile && (
                        <div className=" flex items-center space-x-2">
                          <img
                            src={getFileIcon()}
                            alt="file icon"
                            className="w-8 h-8"
                          />

                        </div>
                      )}
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Введите сообщение"
                        className="flex-1 btntextchat"
                      />
                      <button type="submit">
                        <img src={'/chat/img/send.png'} alt="Send" className='imgChatIcon' />
                      </button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-500">
                  Выберите чат для начала переписки
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}